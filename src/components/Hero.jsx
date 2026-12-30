import ProductCard from './ProductCard';
import products from '../assets/products';
import { useEnquiry } from '../enquiry';

export default function Hero() {
  const openEnquiry = useEnquiry();
  return (
    <>
<section className={"ps-section--categories py-4 d-none d-md-block"}><div className={"container"}><div className={"ps-section__content"}><div className={"ps-categories__list"}><div className={"row"}>{" "}<div className={"col"}>{" "}<div className={"ps-categories__item text-center"}><a className={"ps-categories__link d-flex align-items-center justify-content-center overflow-hidden"} href={"https://www.innovativescaffolding.com/scaffolding-accessories.html"}>{" "}<img src={"https://5.imimg.com/data5/SELLER/Default/2025/12/564676177/YM/TD/MP/236084038/scaffolding-and-shuttering-accessories-125x125.jpeg"} alt={"Scaffolding Accessories"} />
</a>
<a className={"ps-categories__name lne2txt overflow-hidden"} href={"https://www.innovativescaffolding.com/scaffolding-accessories.html"}>{" Scaffolding Accessories "}</a>
</div>
{" "}</div>
{" "}<div className={"col"}>{" "}<div className={"ps-categories__item text-center"}><a className={"ps-categories__link d-flex align-items-center justify-content-center overflow-hidden"} href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html"}>{" "}<img src={"https://5.imimg.com/data5/SELLER/Default/2025/12/564691085/DQ/LS/AO/236084038/u-head-jack-cuplock-scaffolding-system-125x125.png"} alt={"Cuplock Scaffolding System"} />
</a>
<a className={"ps-categories__name lne2txt overflow-hidden"} href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html"}>{" Cuplock Scaffolding System "}</a>
</div>
{" "}</div>
{" "}<div className={"col"}>{" "}<div className={"ps-categories__item text-center"}><a className={"ps-categories__link d-flex align-items-center justify-content-center overflow-hidden"} href={"https://www.innovativescaffolding.com/shuttering-plates.html"}>{" "}<img src={"https://5.imimg.com/data5/SELLER/Default/2026/12/666434835/KG/BY/JB/236084038/shuttering-plates-125x125.png"} alt={"Shuttering Plates"} />
</a>
<a className={"ps-categories__name lne2txt overflow-hidden"} href={"https://www.innovativescaffolding.com/shuttering-plates.html"}>{" Shuttering Plates "}</a>
</div>
{" "}</div>
{" "}<div className={"col"}>{" "}<div className={"ps-categories__item text-center"}><a className={"ps-categories__link d-flex align-items-center justify-content-center overflow-hidden"} href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html"}>{" "}<img src={"https://5.imimg.com/data5/SELLER/Default/2025/7/524380553/PW/VC/VP/236084038/mild-steel-shuttering-wallform-plate-125x125.png"} alt={"Mild Steel Shuttering Plate"} />
</a>
<a className={"ps-categories__name lne2txt overflow-hidden"} href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html"}>{" Mild Steel Shuttering Plate "}</a>
</div>
{" "}</div>
{" "}<div className={"col"}>{" "}<div className={"ps-categories__item text-center"}><a className={"ps-categories__link d-flex align-items-center justify-content-center overflow-hidden"} href={"https://www.innovativescaffolding.com/scaffolding-props-jack.html"}>{" "}<img src={"https://5.imimg.com/data5/SELLER/Default/2025/12/564695354/OA/VD/IK/236084038/scaffolding-props-jack-125x125.png"} alt={"Scaffolding Props Jack"} />
</a>
<a className={"ps-categories__name lne2txt overflow-hidden"} href={"https://www.innovativescaffolding.com/scaffolding-props-jack.html"}>{" Scaffolding Props Jack "}</a>
</div>
{" "}</div>
{" "}<div className={"col"}>{" "}<div className={"ps-categories__item text-center"}><a className={"ps-categories__link d-flex align-items-center justify-content-center overflow-hidden"} href={"https://www.innovativescaffolding.com/scaffoldings.html"}>{" "}<img src={"https://5.imimg.com/data5/SELLER/Default/2025/7/524380970/KS/AU/MH/236084038/mild-steel-walkway-plank-125x125.jpg"} alt={"Scaffoldings"} />
</a>
<a className={"ps-categories__name lne2txt overflow-hidden"} href={"https://www.innovativescaffolding.com/scaffoldings.html"}>{" Scaffoldings "}</a>
</div>
{" "}</div>
{" "}<div className={"col"}>{" "}<div className={"ps-categories__item text-center"}><a className={"ps-categories__link d-flex align-items-center justify-content-center overflow-hidden"} href={"https://www.innovativescaffolding.com/centering-plate.html"}>{" "}<img src={"https://5.imimg.com/data5/SELLER/Default/2025/8/533076851/HK/BJ/CQ/236084038/centring-plates-125x125.png"} alt={"Centering Plate"} />
</a>
<a className={"ps-categories__name lne2txt overflow-hidden"} href={"https://www.innovativescaffolding.com/centering-plate.html"}>{" Centering Plate "}</a>
</div>
{" "}</div>
{" "}<div className={"col"}>{" "}<div className={"ps-categories__item text-center"}><a className={"ps-categories__link d-flex align-items-center justify-content-center overflow-hidden"} href={"https://www.innovativescaffolding.com/mild-steel-pipe.html"}>{" "}<img src={"https://5.imimg.com/data5/SELLER/Default/2025/7/523603726/XX/WI/OR/236084038/mild-steel-ms-pipe-2-inch-218312-125x125.png"} alt={"Mild Steel Pipe"} />
</a>
<a className={"ps-categories__name lne2txt overflow-hidden"} href={"https://www.innovativescaffolding.com/mild-steel-pipe.html"}>{" Mild Steel Pipe "}</a>
</div>
{" "}</div>
{" "}</div>
</div>
</div>
</div>
</section>
<div className={"ps-home ps-home--14 jk-banner-area"}><div className={"container"}>{" "}{" "}<div className={"row"}><div className={"col-md-12"}><div className={"ps-section__carousel h-100"}>{" "}<div className={"row"}><div className={"col-md-9"}><div className={"row"}>{" "}<div className={"col-md-6"}><div className={"ps-section__item"}><div className={"jk-banner-item-warpper overflow-hidden"}>{" "}<div className={"jk_bnr_prd_img d-flex align-items-center justify-content-center"}><a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html#scaffolding-and-shuttering-accessories"} className={"d-flex align-items-center justify-content-center"}><img src={"https://5.imimg.com/data5/SELLER/Default/2025/12/564676177/YM/TD/MP/236084038/scaffolding-and-shuttering-accessories-250x250.jpeg"} alt={"Scaffolding And Shuttering Accessories"} />
</a>
</div>
{" "}<div className={"jk-banner-item-content"}>{" "}<h2><a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html#scaffolding-and-shuttering-accessories"} className={"lne2txt overflow-hidden font-weight-bolder"}>{"Scaffolding And Shuttering Accessories"}</a>
</h2>
{" "}<div className={"jk-price order-last order-sm-0"}><span className={"rs_smbl"}>{" ₹ "}</span>
{"60"}<span className={"rs_unit fs12 clr2 fw5"}>{"/Kg"}</span>
</div>
{" "}<div className={"jk-list-info overflow-hidden mb10"}><ul><li className={"fs14"}><span className={"clr7 fw6"}>{"Material:"}</span>
<span className={"clr2"}>{" Mild Steel"}</span>
</li>
<li className={"fs14"}><span className={"clr7 fw6"}>{"Usage/Application:"}</span>
<span className={"clr2"}>{" Construction"}</span>
</li>
<li className={"fs14"}><span className={"clr7 fw6"}>{"Surface Type:"}</span>
<span className={"clr2"}>{" Color Galvanized"}</span>
</li>
</ul>
</div>
<span className={"ps-btn ps-btn--warning get-q-btn"} onClick={() => openEnquiry()}>{"Get Quote"}</span>
{" "}</div>
{" "}</div>
</div>
</div>
<div className={"col-md-6"}><div className={"ps-section__item"}><div className={"jk-banner-item-warpper overflow-hidden"}>{" "}<div className={"jk_bnr_prd_img d-flex align-items-center justify-content-center"}><a href={"https://www.innovativescaffolding.com/walkway-plank.html#mild-steel-walkway-plank"} className={"d-flex align-items-center justify-content-center"}><img src={"https://5.imimg.com/data5/SELLER/Default/2025/7/525177702/DG/MB/XR/236084038/mild-steel-walkway-plank-250x250.jpeg"} alt={"Mild Steel Walkway Plank"} />
</a>
</div>
{" "}<div className={"jk-banner-item-content"}>{" "}<h2><a href={"https://www.innovativescaffolding.com/walkway-plank.html#mild-steel-walkway-plank"} className={"lne2txt overflow-hidden font-weight-bolder"}>{"Mild Steel Walkway Plank"}</a>
</h2>
{" "}<div className={"jk-price order-last order-sm-0"}><span className={"rs_smbl"}>{" ₹ "}</span>
{"66"}<span className={"rs_unit fs12 clr2 fw5"}>{"/Kg"}</span>
</div>
{" "}<div className={"jk-list-info overflow-hidden mb10"}><ul><li className={"fs14"}><span className={"clr7 fw6"}>{"Plank Material:"}</span>
<span className={"clr2"}>{" Mild Steel"}</span>
</li>
<li className={"fs14"}><span className={"clr7 fw6"}>{"Surface Type:"}</span>
<span className={"clr2"}>{" Color Galvanized"}</span>
</li>
<li className={"fs14"}><span className={"clr7 fw6"}>{"Finish:"}</span>
<span className={"clr2"}>{" Painted"}</span>
</li>
</ul>
</div>
<span className={"ps-btn ps-btn--warning get-q-btn"} onClick={() => openEnquiry()}>{"Get Quote"}</span>
{" "}</div>
{" "}</div>
</div>
</div>
{" "}</div>
</div>
{" "}<div className={"col-12 col-md-3"}><div className={"jk-banner-right h-100 position-relative cp"}>{" "}<a href={"https://www.innovativescaffolding.com/products.html"} className={"d-flex align-items-end"}><div className={"tp_bnr_vm_img position-absolute overflow-hidden"}><img src={"https://5.imimg.com/data5/SELLER/Default/2025/7/523589338/KE/JK/CQ/236084038/u-jack-stirrup-250x250.png"} alt={"Mild Steel U Jack Stirrup"} />
</div>
</a>
{" "}<div className={"d-flex position-relative"}><a href={"https://www.innovativescaffolding.com/products.html"} className={"d-flex align-items-end"}>{" "}<h2 className={"mb-0 mr-3"}>{"View Complete "}<br />
{"Range of products"}</h2>
<svg xmlns={"https://www.w3.org/2000/svg"} width={"16"} height={"16"} viewBox={"0 0 16 16"} fill={"none"}><path d={"M8 9H0V7H8V0L16 8L8 16V9Z"} fill={"white"} />
</svg>
</a>
{" "}<span className={"ps-btn ps-btn--warning get-q-btn d-none"} onClick={() => openEnquiry()}>{"Get Quote"}</span>
</div>
{" "}</div>
</div>
</div>
{" "}</div>
</div>
</div>
{" "}{" "}{" "}<div className={"mt15"}><div className={"ps-section__carousel"}>{" "}<div className={"row home_boxes"}>{products[0].map((p) => <ProductCard key={p.name} {...p} />)}
</div>
{" "}</div>
</div>
{" "}{" "}</div>
{" "}</div>

    </>
  );
}
