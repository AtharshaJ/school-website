
import { useState } from 'react'
import '../styles/admin.css'

function Admin() {
  const [activePage, setActivePage] = useState('Dashboard')

  const menuItems = [
    'Dashboard',
    'Manage News',
    'Manage Events',
    'Academics & Achievements',
    'School Statistics',
    'Photo Gallery',
    'Related Links',
    'Contact Details',
  ]

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <div className="admin-brand">
          <h2>School Admin</h2>
          <p>WEBSITE MANAGEMENT</p>
        </div>

        <nav className="admin-navigation">
          {menuItems.map((item) => (
            <button
              key={item}
              className={activePage === item ? 'active' : ''}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <button className="admin-logout">
          Log Out
        </button>

      </aside>

      {/* Main content */}
      <main className="admin-main">

        <header className="admin-topbar">
          <h2>{activePage}</h2>
          <span>Administrator</span>
        </header>


        <section className="admin-content">
          {activePage === 'Dashboard' && (
            <>

              <div className="admin-welcome">
                <div>
                  <h1>Welcome back, Administrator!</h1>
                  <p>
                    Here's an overview of your school's website.
                  </p>
                </div>
              </div>

              <div className="admin-stats">

                <div className="admin-stat-card">
                  <p>Published News</p>
                  <h2>12</h2>
                  <span>Articles on the website</span>
                </div>

                <div className="admin-stat-card">
                  <p>Upcoming Events</p>
                  <h2>04</h2>
                  <span>Scheduled school events</span>
                </div>

                <div className="admin-stat-card">
                  <p>Gallery Photos</p>
                  <h2>86</h2>
                  <span>Uploaded photographs</span>
                </div>

                <div className="admin-stat-card">
                  <p>Draft News</p>
                  <h2>03</h2>
                  <span>Unpublished articles</span>
                </div>

              </div>

              <div className="admin-quick-actions">
                <h2>Quick Actions</h2>

                <div className="admin-action-list">
                  <button onClick={() => setActivePage('Manage News')}>
                    + Create News Article
                  </button>

                  <button onClick={() => setActivePage('Manage Events')}>
                    + Add New Event
                  </button>

                  <button onClick={() => setActivePage('Photo Gallery')}>
                    + Upload Photos
                  </button>
                </div>
              </div>
            </>

          )}

          {activePage === 'Manage News' && (
            <div className="admin-section">
              <div className="admin-section-heading">
                <div>
                  <h1>Manage News</h1>
                  <p>Create, edit and publish school news articles.</p>
                </div>

                <button className="admin-primary-button">
                  + Create News
                </button>
              </div>
            </div>
          )}

        </section>


      </main>

    </div>
  )
}

export default Admin
