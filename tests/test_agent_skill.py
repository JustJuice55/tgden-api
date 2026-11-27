"""An agent installs the skill, runs one command and parses the answer — offline checks of that path.

The skill is only worth something if what it tells an agent to run exists: every `tgden <mode>`
it names is a real mode, every tgden.com address it names is a documented public endpoint, and
the install line it prints installs the command it then calls.
"""
import io
import json
import os
from pathlib import Path
import re
import tempfile
import tomllib
import unittest
from unittest.mock import patch
from urllib.parse import parse_qs, urlsplit

from tgden_tools import TOOLS, __version__, run_tool
from tgden_tools.__main__ import main

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'skills' / 'telegram-search' / 'SKILL.md'
PUBLIC_ENDPOINTS = {'/api/catalog', '/api/suggest', '/api/mcp', '/api/v1/intent/week', '/api/v1/intent/preview'}


def catalog(kind='chat'):
    return {'items': [{'username': 'DubaiRentArenda', 'entity_type': kind, 'title': 'Dubai Rent'}], 'total': 641}


class AgentCliTests(unittest.TestCase):
    def setUp(self):
        self.no_network = patch('urllib.request.OpenerDirector.open', side_effect=AssertionError('Tests must be offline'))
        self.no_network.start()
        self.addCleanup(self.no_network.stop)

    def test_json_mode_prints_the_result_and_writes_no_files(self):
        with tempfile.TemporaryDirectory() as directory:
            cwd = os.getcwd()
            os.chdir(directory)
            try:
                stdout = io.StringIO()
                with patch('tgden_tools.__main__.run_tool', return_value={'tool': 'groups', 'items': [{'username': 'x'}], 'count': 1}) as run, \
                        patch('sys.stdout', stdout):
                    self.assertEqual(main(['groups', '--query', 'dubai rent', '--json']), 0)
                self.assertEqual(json.loads(stdout.getvalue())['items'][0]['username'], 'x')
                self.assertEqual(run.call_args.kwargs['via'], 'agent')
                self.assertEqual(list(Path(directory).iterdir()), [], 'agent mode must not leave files behind')
            finally:
                os.chdir(cwd)

    def test_file_mode_keeps_the_free_tools_attribution(self):
        with tempfile.TemporaryDirectory() as directory:
            with patch('tgden_tools.__main__.run_tool', return_value={'tool': 'groups', 'items': [], 'count': 0, 'source': 's'}) as run, \
                    patch('sys.stdout', io.StringIO()):
                main(['groups', '--query', 'python', '--output', str(Path(directory) / 'out')])
            self.assertEqual(run.call_args.kwargs['via'], 'files')

    def test_agent_links_are_attributed_to_the_skill_and_file_links_are_not(self):
        agent = run_tool('groups', query='dubai rent', fetch_json=lambda url: catalog(), via='agent')['items'][0]
        files = run_tool('groups', query='dubai rent', fetch_json=lambda url: catalog())['items'][0]
        self.assertEqual(parse_qs(urlsplit(agent['catalog_url']).query)['utm_source'], ['agent_skill'])
        self.assertEqual(parse_qs(urlsplit(files['catalog_url']).query)['utm_source'], ['github'])
        self.assertTrue(agent['catalog_url'].startswith('https://tgden.com/en/chat/dubairentarenda?'))
        with self.assertRaises(ValueError):
            run_tool('groups', query='x', fetch_json=lambda url: catalog(), via='elsewhere')

    def test_version_flag_names_the_package_version(self):
        stdout = io.StringIO()
        with patch('sys.stdout', stdout), self.assertRaises(SystemExit) as done:
            main(['--version'])
        self.assertEqual(done.exception.code, 0)
        self.assertIn(__version__, stdout.getvalue())


class PackageTests(unittest.TestCase):
    def test_pip_install_puts_tgden_on_path_with_no_dependencies(self):
        project = tomllib.loads((ROOT / 'pyproject.toml').read_text())['project']
        self.assertEqual(project['scripts']['tgden'], 'tgden_tools.__main__:main')
        self.assertEqual(project['version'], __version__)
        self.assertEqual(project.get('dependencies', []), [])
        self.assertIn(project['requires-python'], ('>=3.10',))


class SkillContractTests(unittest.TestCase):
    def setUp(self):
        self.text = SKILL.read_text()
        match = re.match(r'---\n(.*?)\n---\n', self.text, re.S)
        self.assertIsNotNone(match, 'SKILL.md needs YAML frontmatter')
        self.front = dict(line.split(': ', 1) for line in match.group(1).splitlines() if ': ' in line)
        self.body = self.text[match.end():]

    def test_frontmatter_is_discoverable(self):
        self.assertEqual(self.front['name'], 'telegram-search')
        self.assertTrue(re.fullmatch(r'[a-z0-9-]{1,64}', self.front['name']))
        self.assertLessEqual(len(self.front['description']), 1024)
        for word in ('Telegram', 'groups', 'channels', 'bots', 'no Telegram account'):
            self.assertIn(word, self.front['description'])

    def test_every_command_the_skill_names_is_a_real_mode(self):
        named = set(re.findall(r'\btgden ([a-z][a-z-]*) --', self.body))
        self.assertTrue(named, 'the skill must show at least one command')
        self.assertLessEqual(named, set(TOOLS), named - set(TOOLS))

    def test_every_tgden_address_the_skill_names_is_a_documented_public_endpoint(self):
        paths = {urlsplit(u).path for u in re.findall(r'https://tgden\.com(/api/[^\s`"?)<]*)', self.body) for u in ['https://tgden.com' + u]}
        self.assertTrue(paths)
        self.assertLessEqual(paths, PUBLIC_ENDPOINTS, paths - PUBLIC_ENDPOINTS)

    def test_install_line_installs_this_repository(self):
        self.assertIn('git+https://github.com/JustJuice55/tgden-api', self.body)
        self.assertIn('--json', self.body)

    def test_card_links_carry_the_skill_attribution(self):
        cards = re.findall(r'https://tgden\.com/(?:en|ru)/(?:chat|channel)/<username>\S*', self.body)
        self.assertTrue(cards)
        self.assertTrue(all('utm_source=agent_skill' in card for card in cards), cards)


if __name__ == '__main__':
    unittest.main()
