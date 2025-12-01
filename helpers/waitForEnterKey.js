import readline from 'readline';

export async function waitForEnterKey() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) =>
    rl.question('🎹 press enter ', () => {
      rl.close();
      resolve();
    })
  );
}
