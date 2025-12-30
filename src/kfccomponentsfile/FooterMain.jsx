import Footer from "./Footer";
import { footerData } from "../Data";

const FooterMain = () => {
  return (
    <div style={{ background: "black", color: "white", padding: "30px" }}>
      <h2>{footerData.brand.name}</h2>

      <div style={{ display: "flex", gap: "40px" }}>
        {footerData.columns.map(col => (
          <Footer heading={col.heading} links={col.links} />
        ))}
      </div>

      <p style={{alignItems:"center", marginLeft:"220px"}}>{footerData.copyright}</p>
    </div>
  );
};

export default FooterMain;
