import { Component } from "react";
import { offerData } from "./Data";
import KfcCards from "./KfcCards";

class Cards extends Component {
  render() {
    return (
     <div
  style={{
    display: "flex",
    gap: "50px",
    flexWrap: "wrap",
    width: "100%",
    justifyContent: "flex-start"
  }}
>
        {offerData.map(item => (
          <KfcCards
            title={item.title}
            src={item.bannerImage}
            badge={item.badgeText}
            price={item.minOrderValue}
            cta={item.ctaText}
            details={item.detailsLink}
          />
        ))}
      </div>
    );
  }
}

export default Cards;
