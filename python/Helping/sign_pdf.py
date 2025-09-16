import hashlib
import base64
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives.serialization import load_pem_private_key

def sign_pdf(pdf_path, signed_pdf_path, private_key_path):
    # Read the PDF
    with open(pdf_path, "rb") as f:
        pdf_data = f.read()

    # Compute hash of the content
    content_hash = hashlib.sha256(pdf_data).digest()

    # Load private key
    with open(private_key_path, "rb") as f:
        private_key = load_pem_private_key(f.read(), password=None)

    # Sign the hash
    signature = private_key.sign(
        content_hash,
        padding.PKCS1v15(),
        hashes.SHA256()
    )

    # Encode signature as base64
    b64_signature = base64.b64encode(signature)

    # Append signature to PDF with a marker
    with open(signed_pdf_path, "wb") as f:
        f.write(pdf_data)
        f.write(b"\n%%SIGNATURE%%\n")
        f.write(b64_signature)

    print(f"✅ Signed PDF saved as: {signed_pdf_path}")


if __name__ == "__main__":
    sign_pdf("wipe_report.pdf", "wipe_report_signed.pdf", "private_key.pem")
