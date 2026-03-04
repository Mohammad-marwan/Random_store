import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa";
import { ShoppingCart } from "lucide-react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        {/* Logo / Title */}
        <div>
          <h2 style={{ marginBottom: "10px" }}>Random store</h2>
          <p>أفضل متجر إلكتروني بأفضل الأسعار 🔥</p>
        </div>

        {/* Links */}
        <div>
          <h4>روابط سريعة</h4>
          <ul style={styles.list}>
            <li>الرئيسية</li>
            <li>المنتجات</li>
            <li>تواصل معنا</li>
          </ul>
        </div>

        {/* Social + Cart */}
        <div>
          <h4>تابعنا</h4>
          <div style={styles.icons}>
            <FaFacebook size={22} />
            <FaInstagram size={22} />
            <FaGithub size={22} />
            <ShoppingCart size={22} />
          </div>
        </div>
      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} جميع الحقوق محفوظة
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#111",
    color: "white",
    padding: "40px 20px 10px",
    marginTop: "50px",
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "30px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: "30px",
  },
  icons: {
    display: "flex",
    gap: "15px",
    marginTop: "10px",
    cursor: "pointer",
  },
  bottom: {
    textAlign: "center",
    marginTop: "30px",
    borderTop: "1px solid #333",
    paddingTop: "10px",
    fontSize: "14px",
  },
};