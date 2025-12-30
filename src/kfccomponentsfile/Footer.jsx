
// let usefulLinks = {
//   links: ["Useful Links", "Blog", "Privacy", "Terms", "FAQs", "Security", "Contact"]
// };

// let partnerLinks = {
//   link: ["Partner", "Franchise", "Seller", "Warehouse", "Deliver", "Resources"]
// };

// let categoryVeggies = {
//   items: [
//     "Categories",
//     "Vegetables & Fruits",
//     "Cold Drinks & Juices",
//     "Bakery & Biscuits",
//     "Dry Fruits, Masala & Oil",
//     "Paan Corner",
//     "Pharma & Wellness"
//   ]
// };

// let categoryDaily = {
//   items: [
//     "Daily Needs",
//     "Dairy & Breakfast",
//     "Instant & Frozen Food",
//     "Sweet Tooth",
//     "Sauces & Spreads",
//     "Organic & Premium",
//     "Cleaning Essentials"
//   ]
// };

// let categoryLifestyle = {
//   items: [
//     "Lifestyle",
//     "Baby Care",
//     "Home Furnishing & Decor",
//     "Beauty & Cosmetics",
//     "Electronics & Electricals",
//     "Toys & Games",
//     "Rakhi Gifts"
//   ]
// };

// function Footer () {
  
//     return <> 
//     <div id="container"><h3>UseFul Links</h3>
//       <h3>Categories</h3></div>
      
//       <div id="list_container">
       
//         <ul>
//           {usefulLinks.links.map((item) => (           
//             <li>{item}</li>
            
//           ))}
//         </ul>

//         <ul>
//           {partnerLinks.link.map((item) => (
//             <li>{item}</li>
//           ))}
//         </ul>

//         <ul>
//           {categoryVeggies.items.map((item) => (
//             <li>{item}</li>
//           ))}
//         </ul>

//         <ul>
//           {categoryDaily.items.map((item) => (
//             <li>{item}</li>
//           ))}
//         </ul>

//         <ul>
//           {categoryLifestyle.items.map((item) => (
//             <li>{item}</li>
//           ))}
//         </ul>       
//       </div>
    
//     </>
//   }

//   export default Footer;


// const Footer = ({ heading, links }) => {
//   return (
//     <div>
//       <h4>{heading}</h4>
//       <ul style={{ listStyle: "none", padding: 0 }}>
//         {links.map(link => (
//           <li>{link}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Footer;

const Footer = ({ heading, links }) => {
  return (
    <div style={{ minWidth: "300px", height:"200px" }}>
      <h4 style={{ marginBottom: "10px" }}>{heading}</h4>

      <ul style={{
        listStyle: "none",
        padding: "0",
        margin: "0",
        fontSize: "14px",
        lineHeight: "22px",
        color: "#ccc"
      }}>
        {links.map(link => (
          <li>{link}</li>
   
        ))}
      </ul>
    </div>
  );
};

export default Footer;

