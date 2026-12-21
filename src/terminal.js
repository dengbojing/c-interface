export const commands = ['help', 'uname', 'hostname', 'date', 'pwd', 'whoami', 'ls', 'echo', 'clear'];

export function localDate(now = new Date()) {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, '0')).join('-');
}

export function runCommand(raw, locale, now = new Date()) {
  const input = raw.trim();
  if (!input) return null;
  if (input === 'date +%F') return { output: localDate(now) };
  if (input === 'uname -n') return { output: 'interface.uk' };
  if (input === 'uname -s') return { output: 'Linux' };
  const [command] = input.split(/\s/u, 1);
  const args = input.slice(command.length).trimStart();

  if (command === 'echo') return { output: args };
  if (args) return { output: 'unsupport' };

  switch (command) {
    case 'help': return { output: commands.join('  ') };
    case 'uname':
    case 'hostname': return { output: 'interface.uk' };
    case 'date': return { output: new Intl.DateTimeFormat(locale, {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit',
      minute: '2-digit', second: '2-digit', timeZoneName: 'short',
    }).format(now) };
    case 'whoami': return { output: 'guest' };
    case 'pwd': return { output: '/home/guest' };
    case 'ls': return { output: 'about  cases  contact' };
    case 'clear': return { clear: true };
    default: return { output: 'unsupport' };
  }
}
