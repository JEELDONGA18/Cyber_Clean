import tkinter as tk
from PIL import Image, ImageTk
import qrcode
import json, base64, os
import matplotlib.pyplot as plt
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import serialization

# ================= SAMPLE CERTIFICATE DATA =================
certificate_data = {
    "device": "D:\\",
    "size": "500GB",
    "serial": "ABC123",
    "method": "NIST 3-Pass (0s → 1s → Random)",
    "verification": "99.99%",
    "wiped": 99.99,
    "residual": 0.01,
    "cert_id": "CERT-2025-0916-001",
    "issuer": "CyberClean",
    "ssd_warning": "⚠️ NOTE: For SSD partitions, partial wipes may not guarantee full sanitization due to wear-leveling. Full-disk purge is recommended."
}

# ================= RSA KEY HANDLING =================
private_key_file = "private_key.pem"
if os.path.exists(private_key_file):
    with open(private_key_file, "rb") as f:
        private_key = serialization.load_pem_private_key(f.read(), password=None)
else:
    private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    with open(private_key_file, "wb") as f:
        f.write(private_key.private_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PrivateFormat.PKCS8,
            encryption_algorithm=serialization.NoEncryption()
        ))
print("✅ Private key loaded/generated.")

# ================= DIGITAL SIGNATURE =================
data_bytes = json.dumps(certificate_data, sort_keys=True).encode()
signature = private_key.sign(
    data_bytes,
    padding.PKCS1v15(),
    hashes.SHA256()
)
certificate_data["signature"] = base64.b64encode(signature).decode()
print("✅ Certificate digitally signed with RSA.")

# ================= SAVE JSON =================
with open("certificate_data.json", "w") as f:
    json.dump(certificate_data, f, indent=4)
print("✅ Certificate data saved as certificate_data.json")

# ================= GENERATE QR CODE =================
qr_data = f"Certificate ID: {certificate_data['cert_id']}\nSignature: {certificate_data['signature']}"
qr = qrcode.make(qr_data)
qr.save("qr_cert.png")

# ================= PDF GENERATION =================
def generate_pdf(cert, filename="certificate.pdf"):
    c = canvas.Canvas(filename, pagesize=A4)
    width, height = A4

    # Header
    c.setFont("Helvetica-Bold", 16)
    c.drawString(150, height - 50, "SECURE DATA WIPE CERTIFICATE")

    # Device Info
    c.setFont("Helvetica", 10)
    c.drawString(50, height - 100, f"💽 Drive: {cert['device']} ({cert['size']})")
    c.drawString(50, height - 120, f"🔢 Serial: {cert['serial']}")
    c.drawString(50, height - 140, f"🔄 Wiping Method: {cert['method']}")
    c.drawString(50, height - 160, f"✅ Verification: {cert['verification']} Wiped")

    # Signature
    c.setFont("Courier", 8)
    c.drawString(50, height - 200, f"Digital Signature (RSA+SHA256): {cert['signature'][:60]}...")

    # QR Code
    c.drawImage("qr_cert.png", width - 180, height - 240, width=120, height=120)

    # Footer
    c.setFont("Helvetica-Oblique", 9)
    c.drawString(50, 100, f"Issued by: {cert['issuer']}   ✅ Official Stamp")
    c.setFont("Helvetica-Oblique", 7)
    c.setFillColorRGB(1, 0, 0)
    c.drawString(50, 80, cert["ssd_warning"])

    c.save()
    print(f"✅ PDF saved: {filename}")

generate_pdf(certificate_data)

# ================= GUI =================
class CertificateApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Secure Data Wipe Certificate")
        self.root.geometry("900x750")
        self.root.configure(bg="white")

        # Header
        header_frame = tk.Frame(root, bg="white")
        header_frame.pack(pady=10, fill="x")

        tk.Label(header_frame, text="🛡️", font=("Arial", 28), bg="white").pack(side="left", padx=20)
        tk.Label(header_frame, text="SECURE DATA WIPE CERTIFICATE",
                 font=("Arial", 22, "bold"), bg="white").pack(side="left", padx=20)

        # Device Info
        info_frame = tk.LabelFrame(root, text="Device Information", font=("Arial", 12, "bold"), bg="white")
        info_frame.pack(padx=20, pady=10, fill="x")

        tk.Label(info_frame, text=f"💽 Drive: {certificate_data['device']} ({certificate_data['size']})",
                 font=("Arial", 12), bg="white").grid(row=0, column=0, sticky="w", padx=10, pady=5)
        tk.Label(info_frame, text=f"🔢 Serial: {certificate_data['serial']}",
                 font=("Arial", 12), bg="white").grid(row=1, column=0, sticky="w", padx=10, pady=5)
        tk.Label(info_frame, text=f"🔄 Wiping Method: {certificate_data['method']}",
                 font=("Arial", 12), bg="white").grid(row=2, column=0, sticky="w", padx=10, pady=5)
        tk.Label(info_frame, text=f"✅ Verification: {certificate_data['verification']} Wiped",
                 font=("Arial", 12), bg="white", fg="green").grid(row=3, column=0, sticky="w", padx=10, pady=5)

        # Pie Chart
        fig, ax = plt.subplots(figsize=(3.5, 3.5))
        wedges, texts, autotexts = ax.pie(
            [certificate_data["wiped"], certificate_data["residual"]],
            labels=["Wiped", "Residual"],
            colors=["#4CAF50", "#F44336"],
            autopct="%1.2f%%",
            textprops={"fontsize": 10}
        )
        ax.set_title("Wipe Confidence", fontsize=12, fontweight="bold")
        for autotext in autotexts:
            autotext.set_color("white")
            autotext.set_fontsize(10)

        chart_canvas = FigureCanvasTkAgg(fig, root)
        chart_canvas.get_tk_widget().pack(pady=10)

        # ================= Footer + QR/Signature Container =================
        bottom_container = tk.Frame(root, bg="white")
        bottom_container.pack(side="bottom", fill="x")

        # QR Code + Signature Frame (above footer)
        qr_sig_frame = tk.Frame(bottom_container, bg="white")
        qr_sig_frame.pack(side="top", pady=5)

        qr_data = f"Certificate ID: {certificate_data['cert_id']}\nSignature: {certificate_data['signature']}"
        qr = qrcode.make(qr_data)
        qr.save("qr_cert.png")
        qr_img = Image.open("qr_cert.png").resize((120, 120))
        qr_photo = ImageTk.PhotoImage(qr_img)
        tk.Label(qr_sig_frame, image=qr_photo, bg="white").pack()
        self.qr_photo = qr_photo

        tk.Label(qr_sig_frame, text=f"Digital Signature (SHA-256):\n{certificate_data['signature']}",
                 font=("Courier", 10), bg="white").pack(pady=5)

        # Footer Frame
        footer_frame = tk.Frame(bottom_container, bg="white")
        footer_frame.pack(side="bottom", pady=10, fill="x")

        tk.Label(footer_frame, text=f"Issued by: {certificate_data['issuer']}   ✅ Official Stamp",
                 font=("Arial", 12, "italic"), bg="white").pack()
        tk.Label(footer_frame, text=certificate_data["ssd_warning"],
                 font=("Arial", 10, "italic"), fg="red", bg="white", wraplength=800, justify="center").pack()

# ================= RUN GUI =================
if __name__ == "__main__":
    root = tk.Tk()
    app = CertificateApp(root)
    root.mainloop()