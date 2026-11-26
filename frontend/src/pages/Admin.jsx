
import { useState } from 'react'
import '../styles/admin.css'

const emptyForm = {
  postFormat: 'Article',
  title: '',
  category: 'News',
  achievementType: 'Sports',
  date: '',
  image: null,
  content: '',
  platform: 'Facebook',
  postUrl: '',
}

function Admin() {
  // ==============================
  // STATES
  // ==============================

  const [activePage, setActivePage] = useState('Dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  const [newsArticles, setNewsArticles] = useState([])
  const [achievementArticles, setAchievementArticles] = useState([])

  const [contentType, setContentType] = useState('News')
  const [achievementFilter, setAchievementFilter] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)

  const [showNewsEditor, setShowNewsEditor] = useState(false)
  const [editingNewsId, setEditingNewsId] = useState(null)
  const [previewNews, setPreviewNews] = useState(null)

  const [contentForm, setContentForm] = useState(emptyForm)

  // ==============================
  // PAGINATION
  // ==============================

  const articlesPerPage = 6

  const currentArticles =
    contentType === 'Achievements'
      ? achievementArticles.filter((article) =>
        achievementFilter === 'All'
          ? true
          : article.achievementType === achievementFilter
      )
      : newsArticles

  const totalPages = Math.ceil(
    currentArticles.length / articlesPerPage
  )

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  )

  const startIndex = (safeCurrentPage - 1) * articlesPerPage

  const displayedArticles = currentArticles.slice(
    startIndex,
    startIndex + articlesPerPage
  )

  // ==============================
  // CATEGORY HELPERS
  // ==============================

  const getCategoryLabel = (article) => {
    if (article.category === 'Achievements') {
      return article.achievementType === 'Academics'
        ? 'Academic Achievement'
        : 'Sports Achievement'
    }

    return article.category
  }


  const getFormatLabel = (format) => {
    const formats = {
      Article: 'Full Article',
      Poster: 'Poster Only',
      SocialLink: 'Social Media Link',
    }

    return formats[format] || 'Full Article'
  }


  // ==============================
  // OPEN CONTENT EDITOR
  // ==============================

  const openContentEditor = (category = 'News') => {
    setContentType(
      category === 'Achievements' ? 'Achievements' : 'News'
    )

    setContentForm({
      ...emptyForm,
      category,
    })

    setEditingNewsId(null)
    setPreviewNews(null)
    setShowNewsEditor(true)
    setCurrentPage(1)
  }

  // ==============================
  // SAVE CONTENT
  // ==============================

  const handleSaveContent = (e) => {
    e.preventDefault()

    const format = contentForm.postFormat

    if (format === 'Article') {
      if (
        !contentForm.title.trim() ||
        !contentForm.date ||
        !contentForm.content.trim()
      ) {
        alert('Please enter the title, date and article content.')
        return
      }
    }



    if (format === 'Poster' && !contentForm.image) {
      const existing = [...newsArticles, ...achievementArticles]
        .find((article) => article.id === editingNewsId)

      if (!existing?.imagePreview) {
        alert('Please upload a poster.')
        return
      }
    }

    if (format === 'SocialLink') {
      if (!contentForm.postUrl.trim()) {
        alert('Please enter the social media post URL.')
        return
      }

      try {
        const parsedUrl = new URL(contentForm.postUrl)

        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
          throw new Error('Invalid URL')
        }
      } catch {
        alert('Please enter a valid social media URL.')
        return
      }
    }

    const isEditing = editingNewsId !== null

    const existingArticle = [
      ...newsArticles,
      ...achievementArticles,
    ].find((article) => article.id === editingNewsId)

    const isAchievement =
      contentForm.category === 'Achievements'

    const newArticle = {
      ...contentForm,
      id: editingNewsId || Date.now(),
      imagePreview: contentForm.image
        ? URL.createObjectURL(contentForm.image)
        : existingArticle?.imagePreview || null,
    }

    // Remove the previous version when editing.
    if (isEditing) {
      setNewsArticles((previous) =>
        previous.filter((article) => article.id !== editingNewsId)
      )

      setAchievementArticles((previous) =>
        previous.filter((article) => article.id !== editingNewsId)
      )
    }

    // Save in the correct list.
    if (isAchievement) {
      setAchievementArticles((previous) => [
        newArticle,
        ...previous.filter((article) => article.id !== newArticle.id),
      ])

      setContentType('Achievements')
      setAchievementFilter(newArticle.achievementType)
    } else {
      setNewsArticles((previous) => [
        newArticle,
        ...previous.filter((article) => article.id !== newArticle.id),
      ])

      setContentType('News')
    }

    setContentForm(emptyForm)
    setEditingNewsId(null)
    setShowNewsEditor(false)
    setPreviewNews(null)
    setCurrentPage(1)

    alert(
      isEditing
        ? 'Content updated successfully!'
        : 'Content published successfully!'
    )
  }

  // ==============================
  // EDIT CONTENT
  // ==============================

  const handleEditContent = (article) => {
    setContentType(
      article.category === 'Achievements'
        ? 'Achievements'
        : 'News'
    )

    setContentForm({
      ...emptyForm,
      ...article,
      image: null,
      postFormat: article.postFormat || 'Article',
    })

    setEditingNewsId(article.id)
    setPreviewNews(null)
    setShowNewsEditor(true)
  }

  // ==============================
  // DELETE CONTENT
  // ==============================

  const handleDeleteContent = (article) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${article.title || getFormatLabel(article.postFormat)}"?`
    )

    if (!confirmDelete) return

    if (article.category === 'Achievements') {
      setAchievementArticles((previous) =>
        previous.filter((item) => item.id !== article.id)
      )
    } else {
      setNewsArticles((previous) =>
        previous.filter((item) => item.id !== article.id)
      )
    }

    setPreviewNews(null)
    setCurrentPage(1)

    alert('Content deleted successfully!')
  }

  // ==============================
  // NAVIGATION
  // ==============================

  const navigateTo = (page) => {
    setActivePage(page)
    setMenuOpen(false)
    setShowNewsEditor(false)
    setPreviewNews(null)
  }

  // ==============================
  // PAGE
  // ==============================

  return (
    <div className="admin-layout">

      {/* HEADER */}

      <header className="admin-header">
        <div className="admin-header-brand">
          <h2>SCHOOL ADMIN</h2>
          <span>WEBSITE MANAGEMENT</span>
        </div>

        <button
          className="admin-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* NAVIGATION OVERLAY */}

      {menuOpen && (
        <div className="admin-navigation-overlay">
          <nav className="admin-full-navigation">

            {[
              'Dashboard',
              'Manage Content',
              'School Statistics',
              'Photo Gallery',
              'Related Links',
              'Contact Details',
            ].map((item, index) => (
              <button
                key={item}
                className={activePage === item ? 'active' : ''}
                onClick={() => navigateTo(item)}
              >
                <span>0{index + 1}</span>
                {item}
              </button>
            ))}

            <button
              className="admin-overlay-logout"
              onClick={() => setMenuOpen(false)}
            >
              Log Out
            </button>

          </nav>
        </div>
      )}

      {/* MAIN CONTENT */}

      <main className="admin-main">

        <header className="admin-topbar">
          <h2>{activePage}</h2>
          <span>Administrator</span>
        </header>

        <section className="admin-content">

          {/* DASHBOARD */}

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
                  <h2>{newsArticles.length}</h2>
                  <span>Published content</span>
                </div>

                <div className="admin-stat-card">
                  <p>Upcoming Events</p>
                  <h2>
                    {newsArticles.filter(
                      (article) => article.category === 'Events'
                    ).length}
                  </h2>
                  <span>School events</span>
                </div>

                <div className="admin-stat-card">
                  <p>Achievements</p>
                  <h2>{achievementArticles.length}</h2>
                  <span>School achievements</span>
                </div>

                <div className="admin-stat-card">
                  <p>Gallery Photos</p>
                  <h2>0</h2>
                  <span>Uploaded photographs</span>
                </div>

              </div>

              <div className="admin-quick-actions">
                <h2>Quick Actions</h2>

                <div className="admin-action-list">

                  <button
                    onClick={() => {
                      navigateTo('Manage Content')
                      openContentEditor('News')
                    }}
                  >
                    + Create News Article
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('Manage Content')
                      openContentEditor('Events')
                    }}
                  >
                    + Add New Event
                  </button>

                  <button
                    onClick={() => navigateTo('Photo Gallery')}
                  >
                    + Upload Photos
                  </button>

                </div>
              </div>
            </>
          )}

          {/* ARTICLE DETAIL PAGE */}

          {activePage === 'Manage Content' && previewNews && (
            <div className="admin-section admin-article-page">

              <button
                className="admin-secondary-button"
                onClick={() => setPreviewNews(null)}
              >
                ← Back to Content
              </button>

              <div className="admin-detail-content">

                <span className="admin-article-category">
                  {getCategoryLabel(previewNews)}
                </span>

                <h1>
                  {previewNews.title ||
                    getFormatLabel(previewNews.postFormat)}
                </h1>

                <p className="admin-article-date">
                  {previewNews.date}
                </p>

                {/* ARTICLE IMAGE - ONLY ONE IMAGE */}

                {previewNews.imagePreview && (
                  <img
                    className="admin-detail-image"
                    src={previewNews.imagePreview}
                    alt={previewNews.title || 'School poster'}
                  />
                )}

                {previewNews.postFormat === 'SocialLink' && (
                  <div className="admin-social-link-detail">
                    <p>
                      Platform: {previewNews.platform}
                    </p>

                    {previewNews.content && (
                      <p>{previewNews.content}</p>
                    )}

                    <a
                      href={previewNews.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Original Post →
                    </a>
                  </div>
                )}

                {previewNews.content && (
                  <div className="admin-detail-full-text">
                    {previewNews.content}
                  </div>
                )}

                {previewNews.postFormat === 'SocialLink' && (
                  <p className="admin-social-platform">
                    {previewNews.platform} post
                  </p>
                )}

                <div className="admin-article-actions">
                  <button onClick={() => handleEditContent(previewNews)}>
                    Edit Content
                  </button>

                  <button onClick={() => handleDeleteContent(previewNews)}>
                    Delete Content
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* MANAGE CONTENT */}

          {activePage === 'Manage Content' && !previewNews && (
            <div className="admin-section">

              <div className="admin-section-heading">

                <div>
                  <h1>
                    {contentType === 'News'
                      ? 'News & Events'
                      : 'Achievements'}
                  </h1>

                  <p>
                    {contentType === 'News'
                      ? 'Manage school news and upcoming events.'
                      : 'Share your school achievements and accomplishments.'}
                  </p>
                </div>

                {!showNewsEditor && (
                  <button
                    className="admin-primary-button"
                    onClick={() =>
                      openContentEditor(
                        contentType === 'Achievements'
                          ? 'Achievements'
                          : 'News'
                      )
                    }
                  >
                    + Add {
                      contentType === 'Achievements'
                        ? 'Achievement'
                        : 'Content'
                    }
                  </button>
                )}

              </div>

              {/* COMMON CATEGORY TABS */}

              {!showNewsEditor && (
                <>
                  <div className="admin-content-tabs">

                    <button
                      className={contentType === 'News' ? 'active' : ''}
                      onClick={() => {
                        setContentType('News')
                        setCurrentPage(1)
                      }}
                    >
                      News & Events
                    </button>

                    <button
                      className={
                        contentType === 'Achievements' ? 'active' : ''
                      }
                      onClick={() => {
                        setContentType('Achievements')
                        setAchievementFilter('All')
                        setCurrentPage(1)
                      }}
                    >
                      Achievements
                    </button>

                  </div>

                  {contentType === 'Achievements' && (
                    <div className="admin-content-tabs achievement-subtabs">

                      {['All', 'Sports', 'Academics'].map((category) => (
                        <button
                          key={category}
                          className={
                            achievementFilter === category ? 'active' : ''
                          }
                          onClick={() => {
                            setAchievementFilter(category)
                            setCurrentPage(1)
                          }}
                        >
                          {category}
                        </button>
                      ))}

                    </div>
                  )}
                </>
              )}

              {/* ARTICLE LIST */}

              {!showNewsEditor ? (
                <div className="admin-content-list">

                  {currentArticles.length === 0 ? (
                    <div className="admin-empty-state">
                      <h2>
                        No {
                          contentType === 'News'
                            ? 'news or events'
                            : 'achievements'
                        } yet
                      </h2>

                      <p>
                        Click the Add button to publish your first post.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="admin-articles-grid">

                        {displayedArticles.map((article) => (
                          <div
                            className="admin-article-card"
                            key={article.id}
                          >

                            <div className="admin-article-details">

                              <span className="admin-article-category">
                                {getCategoryLabel(article)}
                              </span>

                              <h2>
                                {article.title ||
                                  getFormatLabel(article.postFormat)}
                              </h2>

                              {/* IMAGE BELOW HEADING */}

                              {article.imagePreview && (
                                <img
                                  src={article.imagePreview}
                                  alt={article.title || 'School poster'}
                                />
                              )}

                              <p className="admin-article-date">
                                {article.date}
                              </p>

                              <p className="admin-article-description">
                                {article.postFormat === 'SocialLink'
                                  ? `${article.platform} post`
                                  : article.content?.slice(0, 120)}

                                {article.content?.length > 120 ? '...' : ''}
                              </p>

                              <span className="admin-format-label">
                                {getFormatLabel(article.postFormat)}
                              </span>

                              <div className="admin-article-actions">

                                <button
                                  onClick={() => setPreviewNews(article)}
                                >
                                  Read More →
                                </button>

                                <button
                                  onClick={() => handleEditContent(article)}
                                >
                                  Edit
                                </button>

                                <button
                                  onClick={() => handleDeleteContent(article)}
                                >
                                  Delete
                                </button>

                              </div>

                            </div>
                          </div>
                        ))}

                      </div>

                      {/* PAGINATION */}

                      {totalPages > 1 && (
                        <div className="admin-pagination">

                          <button
                            disabled={safeCurrentPage === 1}
                            onClick={() =>
                              setCurrentPage(safeCurrentPage - 1)
                            }
                          >
                            ← Previous
                          </button>

                          {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                          ).map((page) => (
                            <button
                              key={page}
                              className={
                                safeCurrentPage === page ? 'active' : ''
                              }
                              onClick={() => setCurrentPage(page)}
                            >
                              {page}
                            </button>
                          ))}

                          <button
                            disabled={safeCurrentPage === totalPages}
                            onClick={() =>
                              setCurrentPage(safeCurrentPage + 1)
                            }
                          >
                            Next →
                          </button>

                        </div>
                      )}

                      <p className="admin-pagination-info">
                        Showing {startIndex + 1}–{
                          Math.min(
                            startIndex + articlesPerPage,
                            currentArticles.length
                          )
                        } of {currentArticles.length} posts
                      </p>
                    </>
                  )}

                </div>
              ) : (

                /* CONTENT EDITOR */

                <div className="admin-news-editor">

                  <div className="admin-section-heading">

                    <div>
                      <h1>
                        {editingNewsId
                          ? 'Edit Content'
                          : 'Create Content'}
                      </h1>

                      <p>Choose a format and enter the details.</p>
                    </div>

                    <button
                      type="button"
                      className="admin-secondary-button"
                      onClick={() => {
                        setShowNewsEditor(false)
                        setEditingNewsId(null)
                        setContentForm(emptyForm)
                      }}
                    >
                      Cancel
                    </button>

                  </div>

                  <form
                    className="admin-news-form"
                    onSubmit={handleSaveContent}
                  >

                    {/* POST FORMAT */}

                    <label>Post Format</label>

                    <select
                      value={contentForm.postFormat}
                      onChange={(e) =>
                        setContentForm({
                          ...contentForm,
                          postFormat: e.target.value,
                        })
                      }
                    >
                      <option value="Article">Full Article</option>

                      <option value="Poster">Poster Only</option>
                      <option value="SocialLink">Social Media Link</option>
                    </select>

                    {/* CATEGORY */}

                    <label>Category</label>

                    <select
                      value={
                        contentForm.category === 'Achievements'
                          ? contentForm.achievementType
                          : contentForm.category
                      }
                      onChange={(e) => {
                        const selected = e.target.value

                        if (selected === 'News' || selected === 'Events') {
                          setContentForm({
                            ...contentForm,
                            category: selected,
                            achievementType: 'Sports',
                          })
                        } else {
                          setContentForm({
                            ...contentForm,
                            category: 'Achievements',
                            achievementType: selected,
                          })
                        }
                      }}
                    >
                      <option value="News">News</option>
                      <option value="Events">Events</option>
                      <option value="Sports">Sports Achievement</option>
                      <option value="Academics">Academic Achievement</option>
                    </select>

                    {/* TITLE */}

                    {contentForm.postFormat !== 'Poster' && (
                      <>
                        <label>
                          {contentForm.postFormat === 'SocialLink'
                            ? 'Post Title (Optional)'
                            : 'Article Title'}
                        </label>

                        <input
                          type="text"
                          placeholder="Enter title"
                          value={contentForm.title}
                          onChange={(e) =>
                            setContentForm({
                              ...contentForm,
                              title: e.target.value,
                            })
                          }
                        />
                      </>
                    )}

                    {/* DATE */}

                    {contentForm.postFormat !== 'SocialLink' &&
                      contentForm.postFormat !== 'Poster' && (
                        <>
                          <label>Date</label>

                          <input
                            type="date"
                            value={contentForm.date}
                            onChange={(e) =>
                              setContentForm({
                                ...contentForm,
                                date: e.target.value,
                              })
                            }
                            required={contentForm.postFormat === 'Article'}
                          />
                        </>
                      )}

                    {/* SOCIAL MEDIA PLATFORM */}

                    {contentForm.postFormat === 'SocialLink' && (
                      <>
                        <label>Social Media Platform</label>

                        <select
                          value={contentForm.platform}
                          onChange={(e) =>
                            setContentForm({
                              ...contentForm,
                              platform: e.target.value,
                            })
                          }
                        >
                          <option value="Facebook">Facebook</option>
                          <option value="Instagram">Instagram</option>
                          <option value="YouTube">YouTube</option>
                          <option value="Other">Other</option>
                        </select>

                        <label>Social Media Post URL</label>

                        <input
                          type="url"
                          placeholder="https://..."
                          value={contentForm.postUrl}
                          onChange={(e) =>
                            setContentForm({
                              ...contentForm,
                              postUrl: e.target.value,
                            })
                          }
                          required
                        />
                      </>
                    )}

                    {/* IMAGE */}

                    {contentForm.postFormat !== 'SocialLink' && (
                      <>
                        <label>
                          {contentForm.postFormat === 'Poster'
                            ? 'Upload Poster'
                            : 'Upload Image (Optional)'}
                        </label>

                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            setContentForm({
                              ...contentForm,
                              image: e.target.files[0] || null,
                            })
                          }
                          required={contentForm.postFormat === 'Poster' &&
                            !contentForm.image}
                        />

                        {editingNewsId && !contentForm.image &&
                          contentForm.imagePreview && (
                            <p>Existing image will be kept if no new image is selected.</p>
                          )}
                      </>
                    )}

                    {/* CONTENT */}

                    {contentForm.postFormat !== 'Poster' && (
                      <>
                        <label>
                          {contentForm.postFormat === 'Article'
                            ? 'Full Article Content'
                            : 'Description / Post Text (Optional)'}
                        </label>

                        <textarea
                          rows="8"
                          placeholder={
                            contentForm.postFormat === 'Article'
                              ? 'Write your full article here...'
                              : 'Write a short description...'
                          }
                          value={contentForm.content}
                          onChange={(e) =>
                            setContentForm({
                              ...contentForm,
                              content: e.target.value,
                            })
                          }
                          required={contentForm.postFormat === 'Article'}
                        />
                      </>
                    )}

                    {/* PUBLISH */}

                    <div className="admin-form-actions">

                      <button
                        type="submit"
                        className="admin-primary-button"
                      >
                        {editingNewsId
                          ? 'Update Content'
                          : 'Publish Content'}
                      </button>

                    </div>

                  </form>

                </div>
              )}

            </div>
          )}

        </section>
      </main>
    </div>
  )
}

export default Admin
