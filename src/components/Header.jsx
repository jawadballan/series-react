function Header({ platform, count }) {
    return (
        <header class="header">
            <h1 className="header__logo">{platform}</h1>

            <p className="header__count">
                {count} סדרות בקטלוג
            </p>
        </header>
    );
}

export default Header;
