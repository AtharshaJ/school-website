
import { useEffect, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/firebase'
import '../styles/school-statistics.css'
import {
    GraduationCap,
    Users,
    BookOpen,
    University,
    Award
} from 'lucide-react'

function SchoolStatistics() {
    const [statistics, setStatistics] = useState(null)

    useEffect(() => {
        const statisticsRef = doc(db, 'schoolStatistics', 'current')

        const unsubscribe = onSnapshot(
            statisticsRef,
            (snapshot) => {
                if (snapshot.exists()) {
                    setStatistics(snapshot.data())
                } else {
                    setStatistics({})
                }
            },
            (error) => {
                console.error('Error loading school statistics:', error)
                setStatistics({})
            }
        )

        return () => unsubscribe()
    }, [])

    const cards = [
        {
            icon: GraduationCap,
            label: 'Enrolled Students',
            value: statistics?.students,
            suffix: ''
        },
        {
            icon: Users,
            label: 'Teaching & Non-teaching Staff',
            value: statistics?.staff,
            suffix: ''
        },
        {
            icon: BookOpen,
            label: 'O/L Pass Rate',
            value: statistics?.olPassRate,
            suffix: '%'
        },
        {
            icon: University,
            label: 'University Entrance',
            value: statistics?.universityEntrance,
            suffix: '%'
        },
        {
            icon: Award,
            label: 'Grade 5 Scholarship Pass Rate',
            value: statistics?.scholarshipPassRate,
            suffix: '%'
        }
    ]

    return (
        <section className="school-statistics">
            <div className="statistics-heading">
                <p>OUR SCHOOL IN NUMBERS</p>
                <h2>School at a Glance</h2>
                <span>
                    Discover our growth, achievements and commitment to excellence.
                </span>
            </div>

            <div className="statistics-grid">
                {cards.map((card) => (
                    <div className="statistics-card" key={card.label}>
                        <div className="statistics-icon">
                            <card.icon size={27} strokeWidth={1.8} />
                        </div>

                        <h3>
                            {card.value !== undefined && card.value !== null
                                ? `${card.value}${card.suffix}`
                                : '—'}
                        </h3>

                        <p>{card.label}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default SchoolStatistics
