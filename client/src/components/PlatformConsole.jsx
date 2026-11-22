export default function PlatformConsole() {
  return (
    <div className="console" aria-hidden="true">
      <div className="console__chrome">
        <div className="console__dots">
          <span />
          <span />
          <span />
        </div>
        <div className="console__url">console.glamdoor.ae / operations</div>
        <div className="console__live">Live</div>
      </div>

      <div className="console__body">
        <aside className="console__side">
          <img className="console__mark-logo" src="/logo-dark.png" alt="" />
          {['Overview', 'Bookings', 'Clients', 'WhatsApp', 'Reviews', 'Revenue'].map((item, i) => (
            <div key={item} className={`console__nav-item ${i === 0 ? 'is-active' : ''}`}>
              {item}
            </div>
          ))}
        </aside>

        <div className="console__main">
          <div className="console__header">
            <div>
              <p className="console__kicker">Pro growth brief · Dubai</p>
              <h3>Reactivate idle clients</h3>
            </div>
            <div className="console__pill">AED +18% repeats</div>
          </div>

          <div className="console__metrics">
            <div>
              <span>Bookings</span>
              <strong>128</strong>
            </div>
            <div>
              <span>Repeat rate</span>
              <strong>41%</strong>
            </div>
            <div>
              <span>Home jobs</span>
              <strong>62%</strong>
            </div>
            <div>
              <span>Reviews</span>
              <strong>+14</strong>
            </div>
          </div>

          <div className="console__panels">
            <div className="console__panel">
              <h4>Priority action</h4>
              <p>WhatsApp rebooking offer to 23 clients idle 28+ days after facial.</p>
              <div className="console__bar">
                <i style={{ width: '72%' }} />
              </div>
            </div>
            <div className="console__panel">
              <h4>Top areas</h4>
              <ul>
                <li>
                  <span>JVC</span>
                  <b>94%</b>
                </li>
                <li>
                  <span>Marina</span>
                  <b>81%</b>
                </li>
                <li>
                  <span>Jumeirah</span>
                  <b>76%</b>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
