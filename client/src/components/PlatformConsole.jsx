export default function PlatformConsole() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const slots = [
    { day: 0, label: 'Facial · Sara', tone: 'a' },
    { day: 1, label: 'Home manicure', tone: 'b' },
    { day: 2, label: 'Balayage · Maya', tone: 'a' },
    { day: 3, label: 'Barber · Omar', tone: 'c' },
    { day: 4, label: 'Spa package', tone: 'b' },
    { day: 5, label: 'WhatsApp book', tone: 'c' },
  ];

  return (
    <div className="console" aria-hidden="true">
      <div className="console__chrome">
        <div className="console__dots">
          <span />
          <span />
          <span />
        </div>
        <div className="console__url">app.glamdoor.ae / calendar</div>
        <div className="console__live">Live</div>
      </div>

      <div className="console__body console__body--cal">
        <aside className="console__side">
          <img className="console__mark-logo" src="/logo-dark.png" alt="" />
          {['Calendar', 'Clients', 'WhatsApp', 'Growth', 'Revenue'].map((item, i) => (
            <div key={item} className={`console__nav-item ${i === 0 ? 'is-active' : ''}`}>
              {item}
            </div>
          ))}
        </aside>

        <div className="console__main">
          <div className="console__header">
            <div>
              <p className="console__kicker">This week · Dubai</p>
              <h3>Team calendar</h3>
            </div>
            <div className="console__pill">+6 rebooks</div>
          </div>

          <div className="cal-grid">
            {days.map((d) => (
              <div key={d} className="cal-grid__day">
                {d}
              </div>
            ))}
            {slots.map((s) => (
              <div key={`${s.day}-${s.label}`} className={`cal-grid__slot cal-grid__slot--${s.tone}`} style={{ gridColumn: s.day + 1 }}>
                {s.label}
              </div>
            ))}
          </div>

          <div className="console__metrics console__metrics--compact">
            <div>
              <span>Today</span>
              <strong>14</strong>
            </div>
            <div>
              <span>Home jobs</span>
              <strong>6</strong>
            </div>
            <div>
              <span>WhatsApp</span>
              <strong>92%</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
