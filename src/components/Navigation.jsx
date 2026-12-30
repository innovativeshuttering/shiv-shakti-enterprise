import { useEnquiry } from '../enquiry';
import { searchSubmit } from '../forms';

export default function Navigation() {
  const openEnquiry = useEnquiry();
  return (
    <>
<div className={"ps-navigation ps-header--5"}>{" "}<div className={"container"}>{" "}<div className={"ps-navigation__left"}>{" "}<nav className={"ps-main-menu"}>{" "}<ul className={"menu"}><li className={"has-mega-menu"}><a href={"https://www.innovativescaffolding.com/products.html"} className={""}><svg width={"21"} height={"21"} viewBox={"0 0 21 21"} fill={"none"}><g clipPath={"url(#clip0_18_48)"}><path d={"M19.6875 18.375H1.31251C0.587605 18.375 0 17.7874 0 17.0625C0 16.3376 0.587605 15.75 1.31251 15.75H19.6875C20.4124 15.75 21 16.3376 21 17.0625C21 17.7874 20.4124 18.375 19.6875 18.375Z"} fill={"#fff"} />
<path d={"M19.6875 11.8125H1.31251C0.587605 11.8125 0 11.2249 0 10.5C0 9.77515 0.587605 9.1875 1.31251 9.1875H19.6875C20.4124 9.1875 21 9.7751 21 10.5C21 11.2249 20.4124 11.8125 19.6875 11.8125Z"} fill={"#fff"} />
<path d={"M19.6875 5.24999H1.31251C0.587605 5.24999 0 4.66238 0 3.93748C0 3.21257 0.587605 2.62497 1.31251 2.62497H19.6875C20.4124 2.62497 21 3.21257 21 3.93748C21 4.66238 20.4124 5.24999 19.6875 5.24999Z"} fill={"#fff"} />
</g>
<defs><clipPath id={"clip0_18_48"}><rect width={"21"} height={"21"} fill={"white"} />
</clipPath>
</defs>
</svg>
{"Our Products"}</a>
{" "}<div className={"mega-menu"}><div className={"container"}><div className={"mega-menu__row"}>{" "}<div className={"mega-menu__column"}><a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html"}><h4>{"Scaffolding Accessories"}</h4>
</a>
{" "}<ul className={"sub-menu--mega"}><li><a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html#scaffolding-and-shuttering-accessories"}>{"Scaffolding And Shuttering Accessories"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html#adjustable-acro-span"}>{"Adjustable Acro Span"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html#universal-jack-rod"}>{"Universal Jack Rod"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html#40mm-cuplock-accessories"}>{"40mm Cuplock Accessories"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html#scaffolding-prop-system"}>{"Scaffolding Prop System"}</a>
</li>
<a href={"https://www.innovativescaffolding.com/scaffolding-accessories.html"} className={"mm_va fs14 tdu clr5"}>{"View All Products"}</a>
</ul>
</div>
<div className={"mega-menu__column"}><a href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html"}><h4>{"Cuplock Scaffolding System"}</h4>
</a>
{" "}<ul className={"sub-menu--mega"}><li><a href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html#u-head-jack-cuplock-scaffolding-system"}>{"U Head Jack Cuplock Scaffolding System"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html#base-jack-cuplock-scaffolding-system"}>{"Base Jack Cuplock Scaffolding System"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html#cuplock-scaffolding-system"}>{"Cuplock Scaffolding System"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html#cantilever-frame-cuplock-scaffolding-system"}>{"Cantilever Frame Cuplock Scaffolding System"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html#diagonal-brace-cuplock-scaffolding-system"}>{"Diagonal Brace Cuplock Scaffolding System"}</a>
</li>
<a href={"https://www.innovativescaffolding.com/cuplock-scaffolding-system.html"} className={"mm_va fs14 tdu clr5"}>{"View All Products"}</a>
</ul>
</div>
<div className={"mega-menu__column"}><a href={"https://www.innovativescaffolding.com/shuttering-plates.html"}><h4>{"Shuttering Plates"}</h4>
</a>
{" "}<ul className={"sub-menu--mega"}><li><a href={"https://www.innovativescaffolding.com/shuttering-plates.html#18-gauge-shuttering-plates"}>{"18 Gauge Shuttering Plates"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/shuttering-plates.html#16-gauge-shuttering-plates"}>{"16 Gauge Shuttering Plates"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/shuttering-plates.html#8-gauge-shuttering-plates"}>{"8 Gauge Shuttering Plates"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/shuttering-plates.html#6-gauge-shuttering-plates"}>{"6 Gauge Shuttering Plates"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/shuttering-plates.html#14-gauge-shuttering-plates"}>{"14 Gauge Shuttering Plates"}</a>
</li>
<a href={"https://www.innovativescaffolding.com/shuttering-plates.html"} className={"mm_va fs14 tdu clr5"}>{"View All Products"}</a>
</ul>
</div>
<div className={"mega-menu__column"}><a href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html"}><h4>{"Mild Steel Shuttering Plate"}</h4>
</a>
{" "}<ul className={"sub-menu--mega"}><li><a href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html#27-kg-mild-steel-shuttering-plate"}>{"27 Kg Mild Steel Shuttering Plate"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html#20-kg-mild-steel-shuttering-plate"}>{"20 Kg Mild Steel Shuttering Plate"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html#16-kg-mild-steel-shuttering-plate"}>{"16 Kg Mild Steel Shuttering Plate"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html#15-kg-mild-steel-shuttering-plate"}>{"15 Kg Mild Steel Shuttering Plate"}</a>
</li>
<li><a href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html#13-kg-mild-steel-shuttering-plate"}>{"13 Kg Mild Steel Shuttering Plate"}</a>
</li>
<a href={"https://www.innovativescaffolding.com/mild-steel-shuttering-plate.html"} className={"mm_va fs14 tdu clr5"}>{"View All Products"}</a>
</ul>
</div>
{" "}</div>
<div className={"mega-menu__row"}><a href={"https://www.innovativescaffolding.com/products.html"}><span className={"ps-btn ps-btn--warning d-flex align-items-center justify-content-center"}>{"View All Categories"}</span>
</a>
</div>
</div>
</div>
</li>
<li className={"has-mega-menu"}>{" "}<a href={"https://www.innovativescaffolding.com/profile.html"} className={"d-flex conta_p align-items-center"}>{"About Us"}<span className={"sub-toggle"}><svg xmlns={"https://www.w3.org/2000/svg"} viewBox={"0 0 11 7"} fill={"none"}><path d={"M5.40907 4.31821L1.59091 0.5L0.5 1.59089L5.40907 6.5L10.3182 1.59089L9.22728 0.5L5.40907 4.31821Z"} fill={"white"} />
</svg>
</span>
</a>
{" "}<div className={"mega-menu pfl_mega_menu"}><div className={"container"}><div className={"mega-menu__row"}>{" "}<ul className={"sub-menu--mega d-flex flex-wrap"}><li className={"mega-menu__column"}><a href={"https://www.innovativescaffolding.com/testimonial.html"}>{"Testimonials"}</a>
</li>
</ul>
{" "}</div>
</div>
</div>
{" "}</li>
<li className={"has-mega-menu"}><a href={"https://www.innovativescaffolding.com/enquiry.html"} className={""}>{"Contact Us"}</a>
</li>
</ul>
{" "}</nav>
</div>
{" "}<div className={"ps-navigation__right"}><div className={"ps-header__search header__search22"}>{" "}<form id={"cse-search-box"} method={"get"} name={"frm"} onSubmit={searchSubmit}>{" "}<div className={"ps-search-table"}>{" "}<div className={"input-group"}>{" "}<input className={"form-control ps-input"} type={"text"} id={"ss"} placeholder={"Search Products/Services"} size={"5"} autoComplete={"off"} />
{" "}<div className={"input-group-append d-flex justify-content-center cp"}><span className={"search-btn d-flex justify-content-center align-items-center"}><svg xmlns={"https://www.w3.org/2000/svg"} width={"14"} height={"15"} viewBox={"0 0 14 15"} fill={"none"}><path d={"M11.0482 10.5737L14 13.5248L13.0248 14.5L10.0737 11.5482C8.9757 12.4285 7.60993 12.9072 6.20262 12.9052C2.77877 12.9052 0 10.1265 0 6.70262C0 3.27877 2.77877 0.5 6.20262 0.5C9.62646 0.5 12.4052 3.27877 12.4052 6.70262C12.4072 8.10993 11.9285 9.4757 11.0482 10.5737ZM9.66575 10.0624C10.5404 9.16291 11.0289 7.95722 11.0269 6.70262C11.0269 4.03687 8.86768 1.87836 6.20262 1.87836C3.53687 1.87836 1.37836 4.03687 1.37836 6.70262C1.37836 9.36768 3.53687 11.5269 6.20262 11.5269C7.45722 11.5289 8.66291 11.0404 9.56237 10.1657L9.66575 10.0624Z"} fill={"white"} />
</svg>
{"Search"}</span>
</div>
{" "}<div id={"SearchSuggest"} className={"position-absolute"} style={{"display": "none"}} />
{" "}</div>
</div>
{" "}</form>
{" "}</div>
</div>
{" "}<div className={"sticky-cta"} id={"sticky-cta-btn"} style={{"display": "none"}}>{" "}<div className={"jk-header-right d-flex align-items-center justify-content-end"} style={{"marginTop": "8px"}}>{" "}<div id={"pns"} className={"ps-footer--contact mt-0 cp"} onClick={() => openEnquiry()}><div className={"d-flex align-items-center"}>{" "}<svg style={{"width": "17px", "height": "16px", "opacity": "1"}} viewBox={"0 0 25 24"}><path d={"M14.4912 4.80031e-05C14.3055 4.80031e-05 14.155 0.150515 14.155 0.336254C14.155 0.521994 14.3055 0.67246 14.4912 0.67246C17.0755 0.677714 19.5526 1.70677 21.3797 3.53396C23.2068 5.36134 24.2359 7.83821 24.2412 10.4223C24.2412 10.6081 24.3916 10.7585 24.5774 10.7585C24.7631 10.7585 24.9136 10.6081 24.9136 10.4223C24.9074 7.66007 23.8072 5.01279 21.8541 3.05943C19.9009 1.10617 17.2534 0.0061958 14.4912 0L14.4912 4.80031e-05Z"} />
<path d={"M14.4948 3.98994C16.1984 3.99809 17.8298 4.67812 19.0339 5.88234C20.238 7.08636 20.9171 8.71704 20.9234 10.4191C20.9234 10.6066 21.0755 10.7588 21.2633 10.7588C21.4509 10.7588 21.6033 10.6066 21.6033 10.4191C21.597 8.53699 20.8461 6.73348 19.5146 5.40191C18.1833 4.07034 16.3788 3.31865 14.495 3.31055C14.3072 3.31055 14.155 3.46254 14.155 3.65017C14.155 3.8378 14.3072 3.9898 14.495 3.9898L14.4948 3.98994Z"} />
<path d={"M14.5045 7.32004C15.3236 7.32101 16.1088 7.64689 16.688 8.22592C17.2673 8.80515 17.5932 9.59046 17.594 10.4095C17.594 10.6024 17.7506 10.759 17.9434 10.759C18.1365 10.759 18.2929 10.6024 18.2929 10.4095C18.2922 9.40499 17.8925 8.442 17.1825 7.73172C16.4721 7.02144 15.5089 6.62204 14.5045 6.62109C14.3114 6.62109 14.155 6.77769 14.155 6.97057C14.155 7.16363 14.3114 7.32004 14.5045 7.32004Z"} />
<path d={"M4.42173 11.7953C6.15342 15.1815 8.90545 17.9373 12.2884 19.6728L14.9143 17.0432C15.0716 16.8869 15.2693 16.7774 15.4851 16.7268C15.7009 16.6762 15.9265 16.6865 16.1368 16.7567C17.514 17.2089 18.9544 17.4383 20.4039 17.4362C20.7211 17.4371 21.0251 17.5632 21.2498 17.7871C21.4745 18.0111 21.6017 18.3147 21.6038 18.6321V22.8041C21.6017 23.1214 21.4745 23.4251 21.2498 23.649C21.0251 23.873 20.7211 23.9991 20.4039 24C15.0165 24.0003 9.84966 21.8596 6.03955 18.0488C2.22945 14.238 0.0881707 9.06904 0.0866699 3.67881C0.0887572 3.3615 0.215977 3.05784 0.44066 2.83389C0.665343 2.60994 0.969382 2.4838 1.28653 2.48291H5.47444C5.79045 2.48411 6.09307 2.61071 6.31589 2.83492C6.53871 3.05913 6.66358 3.36263 6.66297 3.67881C6.66056 5.12833 6.8898 6.56891 7.34208 7.94599C7.4101 8.15668 7.4186 8.38208 7.36667 8.59731C7.31474 8.81254 7.20438 9.00923 7.04778 9.16567L4.42173 11.7953Z"} />
</svg>
{" "}<div><div className={"ps-footer__fax lh-sm"}><span id={"pns_details"}>{"Call 07947157595"}</span>
</div>
{" "}<p className={"ps-footer__work m-0"}>{"82% Response rate"}</p>
{" "}</div>
{" "}</div>
</div>
{" "}<div className={"ps-header__right p-0"} onClick={() => openEnquiry()}><button className={"ps-btn ps-btn--warning"}><svg width={"22"} height={"18"} viewBox={"0 0 22 18"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}><g clipPath={"url(#clip0_9_1237)"}><path d={"M19.8 0.409119H2.20002C1.62243 0.408499 1.068 0.634031 0.657959 1.03645C0.247915 1.43887 0.015567 1.98546 0.0115903 2.55684L0 15.4432C0.00761178 16.0154 0.242809 16.5616 0.654567 16.9636C1.06632 17.3656 1.62153 17.5909 2.20002 17.5909H19.8C20.3794 17.5939 20.9364 17.3695 21.3488 16.967C21.7613 16.5643 21.9954 16.0163 22 15.4432V2.55684C21.9954 1.98366 21.7613 1.43569 21.3488 1.03307C20.9364 0.630453 20.3794 0.406068 19.8 0.409119ZM19.8 4.1891C19.8008 4.3453 19.7607 4.49906 19.6836 4.63537C19.6066 4.77168 19.495 4.88589 19.36 4.96687L13.4316 8.58534C12.7006 9.03133 11.8588 9.26754 11 9.26754C10.1412 9.26754 9.2994 9.03133 8.56843 8.58534L2.64003 4.96687C2.505 4.88589 2.39347 4.77168 2.31636 4.63537C2.23924 4.49906 2.19917 4.3453 2.20002 4.1891C2.20042 4.02617 2.24473 3.86628 2.32837 3.72592C2.41201 3.58556 2.53187 3.46979 2.67579 3.39056C2.81971 3.31132 2.98238 3.27147 3.14703 3.27513C3.3117 3.27879 3.47245 3.32581 3.61263 3.41135L8.74215 6.54644C9.42122 6.95975 10.2027 7.17859 11 7.17859C11.7973 7.17859 12.5788 6.95975 13.2579 6.54644L18.3874 3.41135C18.5276 3.32581 18.6883 3.27879 18.8529 3.27513C19.0176 3.27147 19.1803 3.31132 19.3242 3.39056C19.4681 3.46979 19.588 3.58556 19.6717 3.72592C19.7553 3.86628 19.7996 4.02617 19.8 4.1891Z"} fill={"white"} />
</g>
<defs><clipPath id={"clip0_9_1237"}>{" "}<rect width={"22"} height={"18"} fill={"white"} />
{" "}</clipPath>
</defs>
</svg>
<span>{"Send Email"}</span>
</button>
</div>
{" "}</div>
{" "}</div>
{" "}</div>
</div>

    </>
  );
}
