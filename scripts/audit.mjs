#!/usr/bin/env node
// Convenience entry point.
// The canonical script lives inside the skill folder so Claude Code plugin
// installs get it automatically: <skill>/scripts/audit.mjs
import { cli } from '../plugins/github-achievements/skills/github-achievements/scripts/audit.mjs';

cli();
