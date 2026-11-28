
import { useEffect, useState } from 'react'
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'
import '../styles/admin.css'
import { uploadToCloudinary } from '../utils/uploadToCloudinary'
import { uploadPdfToCloudinary } from '../utils/uploadPdfToCloudinary'
import { CLOUDINARY_DELETE_WORKER_URL } from '../cloudinary'


const emptyForm = {
  postFormat: 'Article',
  title: '',
  category: 'News',
  achievementType: 'Sports',
  date: '',
  image: null,
  pdf: null,
  content: '',
  platform: 'Facebook',
  postUrl: '',
  studentResults: [],
}

const emptyStatistics = {
  students: '',
  staff: '',
  olPassRate: '',
  universityEntrance: '',
  scholarshipPassRate: '',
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

  const [loadingContent, setLoadingContent] = useState(true)
  const [contentError, setContentError] = useState('')
  const [uploadingImage, setUploadingImage] = useState(false)
  const [uploadingPdf, setUploadingPdf] = useState(false)

  const [statisticsForm, setStatisticsForm] = useState(emptyStatistics)
  const [loadingStatistics, setLoadingStatistics] = useState(false)
  const [savingStatistics, setSavingStatistics] = useState(false)
  const [statisticsError, setStatisticsError] = useState('')
  // ==============================
  // PAGINATION
  // ==============================


  useEffect(() => {
    const loadContent = async () => {
      try {
        setLoadingContent(true)
        setContentError('')

        const snapshot = await getDocs(
          collection(db, 'websiteContent')
        )

        const articles = snapshot.docs.map((document) => {
          const data = document.data()

          return {
            ...data,
            id: document.id,
            imagePreview: data.imageUrl || null,
          }
        })

        // Sort newest content first
        articles.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() || 0
          const dateB = b.createdAt?.toMillis?.() || 0

          return dateB - dateA
        })

        setNewsArticles(
          articles.filter(
            (article) => article.category !== 'Achievements'
          )
        )

        setAchievementArticles(
          articles.filter(
            (article) => article.category === 'Achievements'
          )
        )

      } catch (error) {
        console.error('Error loading website content:', error)
        setContentError('Unable to load website content. Please refresh.')
      } finally {
        setLoadingContent(false)
      }
    }

    loadContent()
  }, [])


  useEffect(() => {
    if (activePage !== 'Statistics') return

    const loadStatistics = async () => {
      try {
        setLoadingStatistics(true)
        setStatisticsError('')

        const snapshot = await getDoc(
          doc(db, 'schoolStatistics', 'current')
        )

        if (snapshot.exists()) {
          const data = snapshot.data()

          setStatisticsForm({
            students: data.students ?? '',
            staff: data.staff ?? '',
            olPassRate: data.olPassRate ?? '',
            universityEntrance: data.universityEntrance ?? '',
            scholarshipPassRate: data.scholarshipPassRate ?? '',
          })
        } else {
          setStatisticsForm(emptyStatistics)
        }
      } catch (error) {
        console.error('Error loading school statistics:', error)
        setStatisticsError('Unable to load school statistics.')
      } finally {
        setLoadingStatistics(false)
      }
    }

    loadStatistics()
  }, [activePage])

  const handleSaveStatistics = async (e) => {
    e.preventDefault()

    const percentageFields = [
      'olPassRate',
      'universityEntrance',
      'scholarshipPassRate',
    ]

    const numberFields = ['students', 'staff']

    // Validate student and staff counts
    for (const field of numberFields) {
      const value = statisticsForm[field]

      if (value === '' || !Number.isInteger(Number(value)) || Number(value) < 0) {
        setStatisticsError('Student and staff counts must be valid non-negative whole numbers.')
        return
      }
    }

    // Validate percentage values
    for (const field of percentageFields) {
      const value = statisticsForm[field]

      if (
        value === '' ||
        !Number.isFinite(Number(value)) ||
        Number(value) < 0 ||
        Number(value) > 100
      ) {
        setStatisticsError('Pass rates and university entrance must be between 0 and 100.')
        return
      }
    }

    try {
      setSavingStatistics(true)
      setStatisticsError('')

      await setDoc(
        doc(db, 'schoolStatistics', 'current'),
        {
          students: Number(statisticsForm.students),
          staff: Number(statisticsForm.staff),
          olPassRate: Number(statisticsForm.olPassRate),
          universityEntrance: Number(statisticsForm.universityEntrance),
          scholarshipPassRate: Number(statisticsForm.scholarshipPassRate),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )

      alert('School statistics updated successfully!')
    } catch (error) {
      console.error('Error saving school statistics:', error)
      setStatisticsError('Unable to save school statistics. Please try again.')
    } finally {
      setSavingStatistics(false)
    }
  }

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
  // STUDENT RESULT HELPERS
  // ==============================

  const addStudentResult = () => {
    setContentForm((previous) => ({
      ...previous,
      studentResults: [
        ...(previous.studentResults || []),
        {
          name: '',
          indexNumber: '',
          result: '',
          photo: null,
          photoUrl: '',
        },
      ],
    }))
  }

  const updateStudentResult = (index, field, value) => {
    setContentForm((previous) => ({
      ...previous,
      studentResults: previous.studentResults.map((student, i) =>
        i === index
          ? { ...student, [field]: value }
          : student
      ),
    }))
  }

  const removeStudentResult = (index) => {
    setContentForm((previous) => ({
      ...previous,
      studentResults: previous.studentResults.filter(
        (_, i) => i !== index
      ),
    }))
  }

  // ==============================
  // SAVE CONTENT
  // ==============================




  const handleSaveContent = async (e) => {
    e.preventDefault()

    const format = contentForm.postFormat


    // Validate article
    if (format === 'Article') {
      const hasStudentResults =
        contentForm.category === 'Achievements' &&
        ['Academics', 'Sports'].includes(contentForm.achievementType) &&
        (contentForm.studentResults || []).length > 0

      if (
        !contentForm.title.trim() ||
        !contentForm.date ||
        (!contentForm.content.trim() && !hasStudentResults)
      ) {
        alert('Please enter the title, date and article content or student results.')
        return
      }
    }


    // Find existing article when editing
    const existingArticle = [
      ...newsArticles,
      ...achievementArticles,
    ].find((article) => article.id === editingNewsId)


    const isAcademicAchievement =
      contentForm.category === 'Achievements' &&
      ['Academics', 'Sports'].includes(contentForm.achievementType)

    if (
      isAcademicAchievement &&
      (contentForm.studentResults || []).some(
        (student) => !student.name.trim() || !student.result.trim()
      )
    ) {
      alert('Please enter a student name and result for every student card.')
      return
    }


    // Validate poster
    if (
      format === 'Poster' &&
      !contentForm.image &&
      !existingArticle?.imageUrl
    ) {
      alert('Please select an image for the poster.')
      return
    }

    // Validate social media URL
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

    const isAchievement =
      contentForm.category === 'Achievements'

    try {
      let uploadedImage = null
      let uploadedPdf = null

      // Upload image if a new image is selected
      if (contentForm.image) {
        try {
          setUploadingImage(true)
          uploadedImage = await uploadToCloudinary(contentForm.image)
        } finally {
          setUploadingImage(false)
        }
      }


      // Upload student photos and prepare student results
      let savedStudentResults = []

      if (
        contentForm.category === 'Achievements' &&
        ['Academics', 'Sports'].includes(contentForm.achievementType)
      ) {
        try {
          setUploadingImage(true)

          savedStudentResults = await Promise.all(
            (contentForm.studentResults || []).map(async (student) => {
              let photoUrl = student.photoUrl || ''
              let photoPublicId = student.photoPublicId || ''

              if (student.photo) {
                const uploadedPhoto = await uploadToCloudinary(student.photo)

                photoUrl = uploadedPhoto.imageUrl
                photoPublicId = uploadedPhoto.publicId
              }

              return {
                name: student.name.trim(),
                indexNumber: student.indexNumber.trim(),
                result: student.result.trim(),
                photoUrl,
                photoPublicId,
              }
            })
          )
        } finally {
          setUploadingImage(false)
        }
      }


      // Upload PDF if a new PDF is selected
      if (contentForm.pdf) {
        try {
          setUploadingPdf(true)
          uploadedPdf = await uploadPdfToCloudinary(contentForm.pdf)
        } finally {
          setUploadingPdf(false)
        }
      }

      const contentData = {
        postFormat: contentForm.postFormat,
        title: contentForm.title.trim(),
        category: contentForm.category,
        achievementType: contentForm.achievementType,
        date: contentForm.date,
        content: contentForm.content.trim(),
        platform: contentForm.platform,

        studentResults: savedStudentResults,

        postUrl: contentForm.postUrl.trim(),

        imageUrl:
          uploadedImage?.imageUrl ||
          existingArticle?.imageUrl ||
          null,

        imagePublicId:
          uploadedImage?.publicId ||
          existingArticle?.imagePublicId ||
          null,

        pdfUrl:
          uploadedPdf?.pdfUrl ||
          existingArticle?.pdfUrl ||
          null,

        pdfPublicId:
          uploadedPdf?.publicId ||
          existingArticle?.pdfPublicId ||
          null,

        status: 'published',
        updatedAt: serverTimestamp(),
      }

      if (isEditing) {
        await updateDoc(
          doc(db, 'websiteContent', editingNewsId),
          contentData
        )
      } else {
        const newDoc = await addDoc(
          collection(db, 'websiteContent'),
          {
            ...contentData,
            createdAt: serverTimestamp(),
          }
        )

        contentData.id = newDoc.id
      }

      const savedArticle = {
        ...contentData,
        id: editingNewsId || contentData.id,
        imagePreview: contentData.imageUrl,
      }

      // Update the local display
      setNewsArticles((previous) =>
        previous.filter((article) => article.id !== savedArticle.id)
      )

      setAchievementArticles((previous) =>
        previous.filter((article) => article.id !== savedArticle.id)
      )

      if (isAchievement) {
        setAchievementArticles((previous) => [
          savedArticle,
          ...previous,
        ])

        setContentType('Achievements')
        setAchievementFilter(savedArticle.achievementType)
      } else {
        setNewsArticles((previous) => [
          savedArticle,
          ...previous,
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

    } catch (error) {
      console.error('Error saving content:', error)
      alert(error.message || 'Unable to save content. Please try again.')
    } finally {
      setUploadingImage(false)
      setUploadingPdf(false)
    }
  }



  // EDIT CONTENT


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

  //Delete content
  // DELETE CONTENT
  // ==============================



  const handleDeleteContent = async (article) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${article.title || getFormatLabel(article.postFormat)}"?`
    )

    if (!confirmDelete) return

    try {
      // Prepare associated Cloudinary assets
      const assets = []

      if (article.imagePublicId) {
        assets.push({
          publicId: article.imagePublicId,
          type: 'image',
        })
      }

      if (article.pdfPublicId) {
        assets.push({
          publicId: article.pdfPublicId,
          type: 'raw',
        })
      }

      // Delete image and PDF from Cloudinary
      if (assets.length > 0) {
        await deleteCloudinaryAssets(assets)
      }

      // Delete article from Firestore
      await deleteDoc(
        doc(db, 'websiteContent', article.id)
      )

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

      alert('Content and associated media deleted successfully!')

    } catch (error) {
      console.error('Error deleting content:', error)

      alert(
        error.message ||
        'Unable to delete content. Please try again.'
      )
    }
  }


  const deleteCloudinaryAssets = async (assets) => {
    if (!assets.length) return

    const user = auth.currentUser

    if (!user) {
      throw new Error('Please log in again.')
    }

    const idToken = await user.getIdToken()

    const response = await fetch(CLOUDINARY_DELETE_WORKER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ assets }),
    })

    const data = await response.json()

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Cloudinary file deletion failed.')
    }

    return data
  }

  //Navigation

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
              'Statistics',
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
                    onClick={() => navigateTo('Statistics')}
                  >
                    Manage School Statistics →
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





                    {previewNews.pdfUrl && (
                      <div className="admin-pdf-attachment">
                        <span>📄 Attached Document</span>

                        <div className="admin-pdf-actions">
                          <a
                            href={previewNews.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View PDF
                          </a>

                          <a
                            href={previewNews.pdfUrl}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Download PDF
                          </a>
                        </div>
                      </div>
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

                {/* STUDENT RESULT CARDS */}

                {previewNews.category === 'Achievements' &&
                  ['Academics', 'Sports'].includes(previewNews.achievementType) &&
                  previewNews.studentResults?.length > 0 && (

                    <div className="admin-detail-student-results">


                      <div className="admin-detail-student-grid">

                        {previewNews.studentResults.map((student, index) => (

                          <div
                            className="admin-detail-student-card"
                            key={index}
                          >

                            {student.photoUrl ? (
                              <img
                                src={student.photoUrl}
                                alt={student.name}
                                className="admin-detail-student-photo"
                              />
                            ) : (
                              <div className="admin-detail-student-placeholder">
                                <span>👤</span>
                              </div>
                            )}

                            <div className="admin-detail-student-info">

                              <h3>{student.name}</h3>

                              {student.indexNumber && (
                                <p className="admin-detail-student-index">
                                  Index No: {student.indexNumber}
                                </p>
                              )}

                              <div className="admin-detail-student-result">
                                {student.result}
                              </div>

                            </div>

                          </div>

                        ))}

                      </div>

                    </div>
                  )}

                {previewNews.pdfUrl && (
                  <div className="admin-pdf-attachment">
                    <span>📄 Attached Document</span>

                    <div className="admin-pdf-actions">
                      <a
                        href={previewNews.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View PDF
                      </a>

                      <a
                        href={previewNews.pdfUrl}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Download PDF
                      </a>
                    </div>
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

                      {['All', 'Sports', 'Academics', 'Arts & Culture'].map((category) => (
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
                      <option value="Academics">Academic Achievement</option>
                      <option value="Sports">Sports Achievement</option>
                      <option value="Arts & Culture">Arts & Culture</option>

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

                            required={
                              contentForm.postFormat === 'Article' &&
                              !(
                                contentForm.category === 'Achievements' &&
                                ['Academics', 'Sports', 'Arts & Culture'].includes(contentForm.achievementType) &&
                                contentForm.studentResults?.length > 0
                              )
                            }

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

                        <label>Attach PDF (Optional)</label>

                        <input
                          type="file"
                          accept="application/pdf"
                          onChange={(e) =>
                            setContentForm({
                              ...contentForm,
                              pdf: e.target.files[0] || null,
                            })
                          }
                        />

                        {contentForm.pdf && (
                          <p>Selected PDF: {contentForm.pdf.name}</p>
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


                    {/* STUDENT RESULTS - ACADEMIC ACHIEVEMENTS */}

                    {contentForm.category === 'Achievements' &&
                      ['Academics', 'Sports'].includes(contentForm.achievementType) && (

                        <div className="admin-student-results-editor">
                          <div className="student-results-form-header">
                            <div>
                              <h3>Student Results</h3>
                              <p>
                                Add students who achieved outstanding results
                                in this achievement category.
                              </p>
                            </div>

                            <button
                              type="button"
                              className="add-student-btn"
                              onClick={addStudentResult}
                            >
                              <span>+</span> Add Student
                            </button>
                          </div>



                          {contentForm.studentResults?.length > 0 ? (
                            <div className="student-results-form-list">
                              {contentForm.studentResults.map((student, index) => (
                                <div className="student-result-inputs">

                                  {/* STUDENT NAME */}
                                  <label>Student Name</label>
                                  <input
                                    type="text"
                                    placeholder="Enter student name"
                                    value={student.name}
                                    onChange={(e) =>
                                      updateStudentResult(index, 'name', e.target.value)
                                    }
                                    required
                                  />

                                  {/* INDEX NUMBER */}
                                  <label>Index Number (Optional)</label>
                                  <input
                                    type="text"
                                    placeholder="Enter index number"
                                    value={student.indexNumber}
                                    onChange={(e) =>
                                      updateStudentResult(index, 'indexNumber', e.target.value)
                                    }
                                  />

                                  {/* RESULT */}
                                  <label>Result / Achievement</label>
                                  <input
                                    type="text"
                                    placeholder="e.g. 9 A Passes / Provincial 1st Place"
                                    value={student.result}
                                    onChange={(e) =>
                                      updateStudentResult(index, 'result', e.target.value)
                                    }
                                    required
                                  />

                                  {/* STUDENT PHOTO */}
                                  <label>Student Photo (Optional)</label>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                      updateStudentResult(
                                        index,
                                        'photo',
                                        e.target.files[0] || null
                                      )
                                    }
                                  />

                                  {student.photo && (
                                    <p>Selected: {student.photo.name}</p>
                                  )}

                                  {!student.photo && student.photoUrl && (
                                    <p>Existing student photo will be kept.</p>
                                  )}

                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="no-student-results">
                              <span>👥</span>
                              <p>No student results added yet.</p>
                              <small>Click Add Student to enter student details.</small>
                            </div>
                          )}


                        </div>
                      )}


                    {/* PUBLISH */}

                    <div className="admin-form-actions">

                      <button
                        type="submit"
                        className="admin-primary-button"
                        disabled={uploadingImage}
                      >
                        {uploadingImage
                          ? 'Uploading image...'
                          : editingNewsId
                            ? 'Update Content'
                            : 'Publish Content'}
                      </button>

                    </div>

                  </form>

                </div>
              )}

            </div>
          )}

          {activePage === 'Statistics' && (
            <div className="admin-statistics-page">
              <div className="admin-page-heading">
                <div>
                  <h2>Statistics</h2>
                  <p>Update the statistics displayed on the school homepage.</p>
                </div>
              </div>

              {loadingStatistics ? (
                <p>Loading school statistics...</p>
              ) : (
                <form
                  className="admin-statistics-form"
                  onSubmit={handleSaveStatistics}
                >
                  {statisticsError && (
                    <p className="admin-form-error">{statisticsError}</p>
                  )}

                  <div className="statistics-form-grid">
                    <label>
                      Enrolled Students
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={statisticsForm.students}
                        onChange={(e) =>
                          setStatisticsForm({
                            ...statisticsForm,
                            students: e.target.value,
                          })
                        }
                        required
                      />
                    </label>

                    <label>
                      Teaching & Non-teaching Staff
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={statisticsForm.staff}
                        onChange={(e) =>
                          setStatisticsForm({
                            ...statisticsForm,
                            staff: e.target.value,
                          })
                        }
                        required
                      />
                    </label>

                    <label>
                      O/L Pass Rate (%)
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={statisticsForm.olPassRate}
                        onChange={(e) =>
                          setStatisticsForm({
                            ...statisticsForm,
                            olPassRate: e.target.value,
                          })
                        }
                        required
                      />
                    </label>

                    <label>
                      University Entrance (%)
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={statisticsForm.universityEntrance}
                        onChange={(e) =>
                          setStatisticsForm({
                            ...statisticsForm,
                            universityEntrance: e.target.value,
                          })
                        }
                        required
                      />
                    </label>

                    <label>
                      Grade 5 Scholarship Pass Rate (%)
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={statisticsForm.scholarshipPassRate}
                        onChange={(e) =>
                          setStatisticsForm({
                            ...statisticsForm,
                            scholarshipPassRate: e.target.value,
                          })
                        }
                        required
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={savingStatistics}
                  >
                    {savingStatistics ? 'Saving...' : 'Save Statistics'}
                  </button>
                </form>
              )}
            </div>
          )}

        </section>
      </main>
    </div>
  )
}

export default Admin
