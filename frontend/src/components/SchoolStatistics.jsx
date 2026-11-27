
import { useEffect, useState, useRef } from 'react'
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

    const [animatedCounts, setAnimatedCounts] = useState({
        students: 0,
        staff: 0,
        olPassRate: 0,
        universityEntrance: 0,
        scholarshipPassRate: 0,
    })

    const sectionRef = useRef(null)

    // Listen to Firestore in real time
    useEffect(() => {
        const statisticsRef = doc(db, 'schoolStatistics', 'current')

        const unsubscribe = onSnapshot(
            statisticsRef,
            (snapshot) => {
                if (snapshot.exists()) {
                    const data = snapshot.data()

                    console.log('Firestore statistics received:', data)

                    setStatistics(data)
                } else {
                    console.log('Statistics document does not exist')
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

    // Animate all five statistics
    useEffect(() => {
        if (statistics === null || !sectionRef.current) return

        const targets = {
            students: Number(statistics.students) || 0,
            staff: Number(statistics.staff) || 0,
            olPassRate: Number(statistics.olPassRate) || 0,
            universityEntrance: Number(statistics.universityEntrance) || 0,
            scholarshipPassRate: Number(statistics.scholarshipPassRate) || 0,
        }

        let animationFrame

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    const duration = 1800
                    const startTime = performance.now()

                    const animate = (currentTime) => {
                        const progress = Math.min(
                            (currentTime - startTime) / duration,
                            1
                        )

                        const easedProgress = 1 - Math.pow(1 - progress, 3)

                        setAnimatedCounts({
                            students: Math.round(targets.students * easedProgress),
                            staff: Math.round(targets.staff * easedProgress),
                            olPassRate: Number((targets.olPassRate * easedProgress).toFixed(2)),
                            universityEntrance: Number((targets.universityEntrance * easedProgress).toFixed(2)),
                            scholarshipPassRate: Number((targets.scholarshipPassRate * easedProgress).toFixed(2)),
                        })

                        if (progress < 1) {
                            animationFrame = requestAnimationFrame(animate)
                        }
                    }

                    animationFrame = requestAnimationFrame(animate)

                    // Animate only once when the section first becomes visible
                    observer.disconnect()
                }
            },
            {
                threshold: 0.25
            }


        )



        observer.observe(sectionRef.current)

        return () => {
            observer.disconnect()
            cancelAnimationFrame(animationFrame)
        }


    }, [statistics])

    const cards = [
        {
            icon: GraduationCap,
            label: 'Enrolled Students',
            value: animatedCounts.students,
            suffix: '+'
        },
        {
            icon: Users,
            label: 'Teaching & Non-teaching Staff',
            value: animatedCounts.staff,
            suffix: '+'
        },
        {
            icon: BookOpen,
            label: 'O/L Pass Rate',
            value: animatedCounts.olPassRate,
            suffix: '%'
        },
        {
            icon: University,
            label: 'University Entrance',
            value: animatedCounts.universityEntrance,
            suffix: '%'
        },
        {
            icon: Award,
            label: 'Grade 5 Scholarship Pass Rate',
            value: animatedCounts.scholarshipPassRate,
            suffix: '%'
        }
    ]

    return (
        <section className="school-statistics" ref={sectionRef}>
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
                            {card.value.toLocaleString(undefined, {
                                maximumFractionDigits: 2
                            })}
                            {card.suffix}
                        </h3>

                        <p>{card.label}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default SchoolStatistics
