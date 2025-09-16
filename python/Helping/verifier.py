from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import json, base64, os

# Paths to keys
private_key_file = "private_key.pem"
public_key_file = "public_key.pem"

# ================= Step 0: Generate public_key.pem from private_key.pem if it doesn't exist =================
if not os.path.exists(public_key_file):
    with open(private_key_file, "rb") as f:
        private_key = serialization.load_pem_private_key(f.read(), password=None)
    
    public_key = private_key.public_key()
    
    with open(public_key_file, "wb") as f:
        f.write(
            public_key.public_bytes(
                encoding=serialization.Encoding.PEM,
                format=serialization.PublicFormat.SubjectPublicKeyInfo
            )
        )
    print("✅ public_key.pem created from private_key.pem")

# ================= Step 1: Load certificate JSON =================
with open("certificate_data.json") as f:
    cert_data = json.load(f)

# Extract signature (Base64) and remove it from certificate data
signature = base64.b64decode(cert_data.pop("signature"))

# ================= Step 2: Load public key =================
with open(public_key_file, "rb") as f:
    public_key = serialization.load_pem_public_key(f.read())

# ================= Step 3: Serialize certificate data =================
data_bytes = json.dumps(cert_data, sort_keys=True).encode()

# ================= Step 4: Verify signature =================
try:
    public_key.verify(
        signature,
        data_bytes,
        padding.PKCS1v15(),
        hashes.SHA256()
    )
    print("✅ Certificate is VALID and AUTHENTIC")
except:
    print("❌ Certificate verification FAILED")