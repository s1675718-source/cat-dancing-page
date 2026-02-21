function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1>Dancing Cat</h1>
        <p className="subtitle">Click the controls to make the cat dance!</p>
      </header>
      <main className="main-content">{children}</main>
      <footer className="footer">
        <p>Press <kbd>Space</kbd> to toggle, <kbd>D</kbd> to change dance</p>
      </footer>
    </div>
  );
}

export default Layout;
