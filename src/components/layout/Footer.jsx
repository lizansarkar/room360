function Footer() {
  return (
    <footer className="footer footer-center bg-base-100 border-t border-base-200 p-4 text-secondary">
      <aside>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} @lizansarkar
        </p>
      </aside>
    </footer>
  );
}

export default Footer;
