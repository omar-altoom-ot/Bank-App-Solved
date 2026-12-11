import React from 'react';
import AccountCard from './AccountCard.jsx';
import AccountForm from './AccountForm.jsx';
export default function Main({ accounts, addAccount, deleteAccount }) {
  return <main className="wrap"><AccountForm accounts={accounts} addAccount={addAccount}/><h2>Customer accounts</h2><div className="grid">{accounts.map(account => <AccountCard key={account.id} account={account} deleteAccount={deleteAccount}/>)}</div>{accounts.length === 0 && <p>No accounts yet. Add one using the form.</p>}</main>;
}
