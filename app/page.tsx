
import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 0"
      }}>
        <h2>REVORA AI</h2>
        <div style={{display:"flex", gap:"18px"}}>
          <Link href="/login">Login</Link>
          <Link href="/signup">Get Started</Link>
        </div>
      </nav>

      <section style={{
        textAlign:"center",
        padding:"100px 10px"
      }}>
        <p style={{color:"#b99a58"}}>
          AI POWERED GOOGLE REVIEW PLATFORM
        </p>

        <h1 style={{
          fontSize:"clamp(38px, 7vw, 68px)",
          margin:"25px 0",
          fontWeight:800
        }}>
          Grow Your Business
          <br />
          With Smart Reviews.
        </h1>

        <p style={{
          color:"#aaa",
          fontSize:"18px",
          maxWidth:"600px",
          margin:"auto",
          lineHeight:1.8
        }}>
          Create smart Google Review QR codes,
          manage business reviews and grow your
          online reputation with REVORA AI.
        </p>

        <div style={{
          display:"flex",
          justifyContent:"center",
          gap:"15px",
          marginTop:"35px",
          flexWrap:"wrap"
        }}>
          <Link href="/signup" style={{
            background:"#c5a45e",
            color:"#09090f",
            padding:"16px 28px",
            borderRadius:"10px",
            fontWeight:700
          }}>
            Start Free →
          </Link>

          <Link href="/login" style={{
            border:"1px solid #555",
            padding:"16px 28px",
            borderRadius:"10px"
          }}>
            Login
          </Link>
        </div>
      </section>

      <section style={{
        textAlign:"center",
        padding:"40px 10px"
      }}>
        <h2>Everything You Need</h2>
        <p style={{color:"#aaa", marginTop:"15px"}}>
          Smart QR Generation · Review Redirect ·
          Agency Dashboard · AI Review Management
        </p>
      </section>

      <footer style={{
        textAlign:"center",
        padding:"40px 10px",
        color:"#888"
      }}>
        © 2026 REVORA AI. All Rights Reserved.
      </footer>
    </main>
  );
        }
      
