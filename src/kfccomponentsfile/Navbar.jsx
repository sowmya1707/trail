 let Navbar=()=>
{
    return <>
    <header className="kfc_navbar"  id="set_location_navbar">
        <i className="fa-solid fa-location-dot" id="location_icon"></i>
        <h1 id="location_content">Allow location access for local store menu and promos</h1>
        <button id="location_button">set Location</button>
    </header>
    <br />
    <hr  className="kfc_navbar" style={{border:"0.5px solid lightgray"}} />
    <nav className="kfc_navbar" id="kfc_navbar_signin" >
        <div id="kfc_first_div">
            <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="kfc_logo" id="kfc_logo" />
            <h4 className="menu_options">Menu</h4>
            <h4 className="menu_options">Deals</h4>
        </div>
        <div id="kfc_second_div">
            <span id="sign_in_data">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" alt="signinLogo" id="signin_logo" />
                <h4>Sign In</h4>
            </span>
            <h1>|</h1>
            <img src="//images.ctfassets.net/wtodlh47qxpt/6qtBVFuno7pdwOQ9RIvYm9/d13e9b7242980972cf49beddde2cc295/bucket_cart_icon.svg" alt="" id="cart_logo"/>
        </div>
    </nav>
    </>
}
export default Navbar;