import React, { useState } from 'react';
export default function AccountForm({ accounts, addAccount }) {
  const [customerName, setCustomerName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountType, setAccountType] = useState('Savings');
  const [error, setError] = useState('');
  function handleSubmit(event) {
    event.preventDefault();
    if (!customerName.trim() || !/^\d{6}$/.test(accountNumber.trim())) { setError('Enter a customer name and a six-digit account number.'); return; }
    if (accounts.some(a => a.accountNumber === accountNumber.trim())) { setError('This account number already exists.'); return; }
    addAccount({ customerName: customerName.trim(), accountNumber: accountNumber.trim(), accountType });
    setCustomerName(''); setAccountNumber(''); setAccountType('Savings'); setError('');
  }
  return <form onSubmit={handleSubmit}><h2>Add a new account</h2><div className="fields"><label>Customer name<input required value={customerName} onChange={e => setCustomerName(e.target.value)}/></label><label>Account number<input required inputMode="numeric" maxLength={6} value={accountNumber} onChange={e => setAccountNumber(e.target.value)}/></label><label>Account type<select value={accountType} onChange={e => setAccountType(e.target.value)}><option>Savings</option><option>Student accounts</option><option>Current</option></select></label><button type="submit">Add account</button></div>{error && <p role="alert" className="error">{error}</p>}</form>;
}
