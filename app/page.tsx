import { listAccounts } from "../lib/accounts";

export default async function Page() {
  const accounts = await listAccounts();

  return (
    <main>
      <h1>Accounts</h1>
      <ul>
        {accounts.map((account) => (
          <li key={account.id}>{account.name}</li>
        ))}
      </ul>
    </main>
  );
}
