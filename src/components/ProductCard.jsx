import { useEnquiry } from '../enquiry';

export default function ProductCard({ name, href, image, price, unit, specs }) {
  const openEnquiry = useEnquiry();
  return (
    <div className="col">
      <div className="jk-banner-product-wrapper overflow-hidden position-relative">
        <a className="d-flex align-items-center justify-content-center" href={href}>
          <img alt={name} src={image} loading="lazy" />
        </a>
        <div className="jk-banner-product-content">
          <h2><a className="overflow-hidden lne2txt aaa" href={href}>{name}</a></h2>
          {price && (
            <div className="jk-banner-product-price mt5">
              <span className="rs_smbl"> ₹ </span>{price}<span className="rs_unit fs12 clr2 fw5">{unit}</span>
            </div>
          )}
          <div className="jk-banner-product-list-info overflow-hidden">
            <ul>
              {specs.map(([label, value]) => (
                <li className="fs14" key={label}><span className="clr7 fw6">{label}</span><span className="clr2"> {value}</span></li>
              ))}
            </ul>
          </div>
          <span className="ps-btn ps-btn--warning get-q-btn position-absolute" onClick={() => openEnquiry(name)}>Get Quote</span>
        </div>
      </div>
    </div>
  );
}
