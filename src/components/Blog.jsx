import React, { useEffect, useState } from 'react';
import './Blog.css';

const blogPosts = [
    {
        id: 1,
        title: "Welcome to Mazen Schools: A New Era of Education",
        excerpt: "Discover how Mazen Schools is revolutionizing education in Pakistan with our unique blend of Turkish architecture, modern technology, and holistic child development.",
        category: "Announcements",
        date: "November 20, 2025",
        image: "/blog_welcome_mazen.png"
    },
    {
        id: 2,
        title: "The Importance of Teneffüs in Student Learning",
        excerpt: "Learn about our unique 10-minute break system after every 40 minutes of class and how it enhances student concentration and well-being.",
        category: "Education",
        date: "November 15, 2025",
        image: "/blog_teneffus_break.png"
    },
    {
        id: 3,
        title: "Ethical Leadership Program: Building Tomorrow's Leaders",
        excerpt: "Our Ethical Leadership Program prepares students to become responsible citizens with strong moral values and leadership skills.",
        category: "Programs",
        date: "November 10, 2025",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80"
    },
    {
        id: 4,
        title: "Campus Tour: Inside Our Turkish-Designed Facilities",
        excerpt: "Take a virtual tour of our state-of-the-art campuses designed by renowned Turkish architects, featuring modern classrooms and facilities.",
        category: "Campus Life",
        date: "November 5, 2025",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80"
    },
    {
        id: 5,
        title: "Technology in Education: Our TTBL Approach",
        excerpt: "Explore how Total Technology Based Learning is transforming the educational experience for our students.",
        category: "Technology",
        date: "October 28, 2025",
        image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&q=80"
    },
    {
        id: 6,
        title: "Parent-Teacher Collaboration: The Open System Approach",
        excerpt: "Discover how our Open System Approach fosters strong partnerships between families and educators for student success.",
        category: "Community",
        date: "October 20, 2025",
        image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=800&q=80"
    }
];

const categories = ["All", "Announcements", "Education", "Programs", "Campus Life", "Technology", "Community"];

const Blog = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [filteredPosts, setFilteredPosts] = useState(blogPosts);

    useEffect(() => {
        // Scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (selectedCategory === "All") {
            setFilteredPosts(blogPosts);
        } else {
            setFilteredPosts(blogPosts.filter(post => post.category === selectedCategory));
        }
    }, [selectedCategory]);

    return (
        <div className="blog-page">
            {/* Blog Hero */}
            <div className="blog-hero">
                <div className="blog-hero-content">
                    <h1>Mazen Blog</h1>
                    <p>Insights, stories, and updates from the Mazen Schools community</p>
                </div>
            </div>

            <div className="container">
                {/* Categories Filter */}
                <div className="blog-categories animate-on-scroll">
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Blog Grid */}
                <div className="blog-grid">
                    {filteredPosts.map((post, index) => (
                        <article key={post.id} className="blog-card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="blog-image">
                                <img src={post.image} alt={post.title} />
                                <div className="blog-category-badge">{post.category}</div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="blog-date">{post.date}</span>
                                </div>
                                <h3>{post.title}</h3>
                                <p>{post.excerpt}</p>
                                <a href="#" className="read-more">
                                    Read More →
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
