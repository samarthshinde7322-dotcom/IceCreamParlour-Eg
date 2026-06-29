import './Footer.css'

const Footer = () => {
    return (
        <div className="footerWeb">
            <p>Hand-churned in small batches every morning.</p>
            <div className="copyright">© {new Date().getFullYear()} Samarth's Icecream</div>
        </div>
    )
}

export default Footer