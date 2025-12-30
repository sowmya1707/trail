let Menu=()=>{
    return <>
    <div className="order_items" >
    <h1  id="order_info">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h1>
    <button id="order_button">Start Order</button>
    </div>
    <br /><br /><br /><br />
    <div id="menu_heading_container">
    <h1 id="browse_menu">BROWSE MENU CATEGORIES</h1>
    <div id="menu_horizantal_line">
        <hr style={{border:"0.5px solid lightgray"}} />
    </div>
    </div>
    <div id="bucket_of_day_container">
        <img src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill" alt="All_In_One_Bucket" />
        <h1 id="bucket_of_day_heading">EPIC BUCKET OF THE DAY</h1>
    </div>
    <div id="menu_grid">
         <div className="menu_items">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill" alt="GoldEdition" className="item_image"/>
            <h1 className="item_name">Gold Edition</h1>
        </div>
        <div className="menu_items">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill" alt="Box Meals" className="item_image"/>
           <h1 className="item_name">BOX MEALS</h1>
        </div>
        <div className="menu_items">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill" alt="Vareity Buckets" className="item_image"/>
            <h1 className="item_name">VAREITY BUCKETS</h1>
       </div>
       <div className="menu_items">
           <img src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill" alt="veg" className="item_image"/>
           <h1 className="item_name">VEG</h1>
       </div>
    </div>
    <div id="menu_row_2">
         <div className="menu_items">
           <img src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill" alt="Chicken Buckets" className="item_image"/>
           <h1 className="item_name">CHICKEN BUCKETS</h1>
       </div>
       <div className="menu_items">
           <img src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill" alt="Burgers" className="item_image"/>
           <h1 className="item_name">BURGERS</h1>
       </div>
       <div className="menu_items">
           <img src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill" alt="=Snacks" className="item_image"/>
           <h1 className="item_name">SNACKS</h1>
       </div>
       <div className="menu_items">
           <img src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill" alt="Rice Bowlz" className="item_image"/>
           <h1 className="item_name">RICE BOWLZ</h1>
       </div>
    </div>
    <div id="menu_row_3">
        <div className="menu_items">
           <img src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" alt="Beverage & Deserts" className="item_image"/>
           <h1 className="item_name">BEVERAGE & DESSERTS</h1>
       </div>
       <div className="menu_items" id="last_Select_option">
           <img src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="HELLO" className="item_image" id="last_Select_option_image"/>
           {/* <h1 className="item_name">View All Menu </h1> */}
       </div>
    </div>
    </>
}
export default Menu;