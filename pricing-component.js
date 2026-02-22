class PricingCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const title = this.getAttribute('title') || 'Plan';
    const price = this.getAttribute('price') || '';
    const btnText = this.getAttribute('button') || 'Select';
    const featuresAttr = this.getAttribute('features') || '';
    const features = featuresAttr ? featuresAttr.split('|') : [];

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; margin: 12px; }
        .card {
          width: 300px;
          background:#fff;
          box-shadow:0 0 10px #ccc;
          padding:16px;
          border-radius:6px;
          text-align:center;
          font-family: Arial, sans-serif;
        }
        .title { font-size:22px; font-weight:700; margin:0 0 8px 0; }
        .price { font-size:18px; color:green; margin:0 0 12px 0; }
        ul { list-style:none; padding:0; margin:0 0 12px 0; text-align:left; }
        li { padding:6px 0; border-bottom:1px solid #eee; }
        button { background:#007bff; color:#fff; padding:10px 20px; border:none; border-radius:4px; cursor:pointer; }
        button:hover { background:#0056b3 }
      </style>
      <div class="card">
        <h2 class="title">${title}</h2>
        <p class="price">${price}</p>
        <ul>
          ${features.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <button>${btnText}</button>
      </div>
    `;
  }
}

customElements.define('pricing-card', PricingCard);

export default PricingCard;
