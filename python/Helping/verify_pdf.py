import hashlib
import base64
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.x509 import load_pem_x509_certificate

def verify_pdf(pdf_path, cert_path):
    # Read the PDF
    with open(pdf_path, "rb") as f:
        pdf_data = f.read()

    # Separate content and signature
    try:
        content, b64_signature = pdf_data.split(b"\n%%SIGNATURE%%\n")
    except ValueError:
        raise ValueError("No signature found in PDF")

    # Decode the signature
    signature = base64.b64decode(b64_signature)

    # Load the certificate and extract the public key
    with open(cert_path, "rb") as f:
        cert_data = f.read()
        cert = load_pem_x509_certificate(cert_data)
        public_key = cert.public_key()

    # Compute hash of content
    content_hash = hashlib.sha256(content).digest()

    # Verify the signature
    try:
        public_key.verify(
            signature,
            content_hash,
            padding.PKCS1v15(),
            hashes.SHA256()
        )
        print("✅ PDF verification successful. Signature is valid.")
    except Exception as e:
        print("❌ Verification failed:", str(e))


if __name__ == "__main__":
    verify_pdf("wipe_report_signed.pdf", "cert.pem")
