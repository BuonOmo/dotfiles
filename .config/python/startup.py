"""
the Python commands in that file are executed before the first
prompt is displayed in interactive mode. The file is executed
in the same namespace where interactive commands are executed
so that objects defined or imported in it can be used without
qualification in the interactive session. You can also change
the prompts sys.ps1 and sys.ps2 in this file.
"""

import sys
from pprint import pprint


def _pphook(value):
	if value is not None:
		__builtins__._ = value
		pprint(value)


sys.displayhook = _pphook
