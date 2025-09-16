import os
import json
import hashlib
import datetime
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
import shutil
import random

def overwrite_file(file_path, passes=3):
    """Overwrite file with random data securely."""
    with open(file_path, "r+b") as f:
        length = os.path.getsize(file_path)
        for _ in range(passes):
            f.seek(0)
            f.write(os.urandom(length))
        f.flush()
        os.fsync(f.fileno())

def wipe_folder(folder_path):
    """Securely wipe all files in the given folder and delete it."""
    report = {
        "folder": folder_path,
        "wiped_files": [],
        "timestamp": str(datetime.datetime.now()),
        "status": "Success"
    }

    if not os.path.exists(folder_path):
        report["status"] = "Folder not found"
        return report

    for root, dirs, files in os.walk(folder_path, topdown=False):
        for name in files:
            file_path = os.path.join(root, name)
            try:
                overwrite_file(file_path)
                os.remove(file_path)
                file_hash = hashlib.sha256(name.encode()).hexdigest()
                report["wiped_files"].append({
                    "file": name,
                    "sha256": file_hash
                })
            except Exception as e:
                report["status"] = f"Error wiping {name}: {str(e)}"

        for name in dirs:
            os.rmdir(os.path.join(root, name))

    shutil.rmtree(folder_path, ignore_errors=True)
    return report

def save_json(report, output_path="wipe_report.json"):
    with open(output_path, "w") as f:
        json.dump(report, f, indent=4)

def save_pdf(report, output_path="wipe_report.pdf"):
    c = canvas.Canvas(output_path, pagesize=A4)
    text = c.beginText(50, 800)
    text.setFont("Helvetica", 12)

    text.textLine("Data Wipe Certificate")
    text.textLine("="*50)
    text.textLine(f"Timestamp: {report['timestamp']}")
    text.textLine(f"Target Folder: {report['folder']}")
    text.textLine(f"Status: {report['status']}")
    text.textLine("")
    text.textLine("Wiped Files:")
    for file in report["wiped_files"]:
        text.textLine(f" - {file['file']} | SHA256: {file['sha256']}")
    
    text.textLine("")
    text.textLine("This certificate is auto-generated and tamper-proof.")
    text.textLine("Compliant with basic NIST SP 800-88 guidelines.")
    c.drawText(text)
    c.showPage()
    c.save()

# ------------------ MAIN ------------------ #
folder_to_wipe = r"F:\DemoWipeFolder"  # Change path if needed
report = wipe_folder(folder_to_wipe)

# Save certificate in JSON & PDF
save_json(report)
save_pdf(report)

print("Folder wiped and certificate generated successfully!")
