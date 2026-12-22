from html.parser import HTMLParser
from pathlib import Path
from unittest import TestCase


class HeadingParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.headings = []
        self.in_heading = False

    def handle_starttag(self, tag, attrs):
        if tag == "h1":
            self.headings.append("")
            self.in_heading = True

    def handle_endtag(self, tag):
        if tag == "h1":
            self.in_heading = False

    def handle_data(self, data):
        if self.in_heading:
            self.headings[-1] += data


class HomepageTest(TestCase):
    def test_main_heading_greets_visitors(self):
        homepage = Path(__file__).resolve().parents[1] / "public" / "index.html"
        parser = HeadingParser()
        parser.feed(homepage.read_text(encoding="utf-8"))
        self.assertEqual([heading.strip() for heading in parser.headings], ["Hello, world!"])
