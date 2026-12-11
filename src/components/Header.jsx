import React from 'react';
export default function Header({ numberOfAccounts }) {
  return <header><div className="wrap top"><div><span className="eyebrow">ACCOUNT MANAGEMENT</span><h1>Bank App</h1></div><div className="count">Total accounts <strong>{numberOfAccounts}</strong></div></div></header>;
}
