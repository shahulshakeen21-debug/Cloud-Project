# Mohammed Shakeen S. — Cloud Engineering Portfolio

A static personal portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript** following an *Understated Engineering Elegance* visual system, designed for **Amazon AWS S3 static website hosting**.

---

## Project Structure

```text
cloud-hosted-website/
├── index.html                  # Semantic HTML5 entry page
├── style.css                   # Neutral palette + selective navy (#202D3A) design system
├── script.js                   # Lightweight vanilla JavaScript interactions
├── assets/
│   └── images/
│       ├── project-s3.svg            # S3 static deployment diagram
│       ├── project-digital-twin.svg  # EHV substation telemetry schematic
│       └── project-aegis-trace.svg   # Aegis-TRACE perimeter topology
└── README.md                   # Local run & AWS S3 deployment guide
```

---

## Design System

- **Primary Background:** `#EDEEEB`
- **Secondary Background:** `#F6F5F1`
- **Surface:** `#FFFFFF`
- **Selective Navy Surface:** `#202D3A`
- **Primary Text:** `#292D30`
- **Secondary Text:** `#737A80`
- **Accent Blue:** `#577A9A`
- **Light Blue:** `#DCE5EB`
- **Border:** `#D6D8D5`
- **Typography:** `Manrope` (headings), `Inter` (body), `IBM Plex Mono` (technical metadata), with system fallbacks for offline use.

---

## Run Locally

### Option 1: Open directly
Double-click `index.html` inside `cloud-hosted-website/`.

### Option 2: Python local server
```powershell
cd "c:\Users\shahu\Cloud Projects\cloud-hosted-website"
python -m http.server 8000
```
Open `http://localhost:8000` in your browser. Press `Ctrl + C` to stop.

---

## Deploy Manually to Amazon AWS S3

> Upload the entire `assets/` folder along with `index.html`, `style.css`, and `script.js` so all relative image paths resolve properly.

1. Create an S3 bucket with a globally unique lowercase name.
2. Upload `index.html`, `style.css`, `script.js`, and the `assets/` folder to the bucket root.
3. Under **Properties → Static website hosting**, enable hosting and set **Index document** to `index.html`.
4. Under **Permissions → Block public access**, uncheck *Block all public access* and confirm (required for direct S3 static website hosting).
5. Add a read-only **Bucket policy**, replacing `YOUR-BUCKET-NAME`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

6. Open the **Bucket website endpoint** URL under **Properties → Static website hosting** to test.
7. **Security note:** Direct S3 website hosting requires public object access and uses HTTP. For production HTTPS sites, keep the **S3 bucket private** and use **Amazon CloudFront** with Origin Access Control (OAC).
8. When finished testing, **Empty** and **Delete** the bucket to clean up AWS resources.
