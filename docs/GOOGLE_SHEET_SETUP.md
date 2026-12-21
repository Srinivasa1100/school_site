# Connect "Apply for Admission" to Your Live Private Google Sheet

Your private Google Sheet is already created and formatted:
- **Sheet:** **Meta Minds Admissions 2027-28**
- **URL:** https://docs.google.com/spreadsheets/d/19vAm6zUWa8MYXY8SUmYarLItP_austJV8jfUDfN43_8/edit
- **Tabs included:**
  1. `Admissions 2027-28` (frozen header row + dropdown validations for `Applying Class` and `Transport Needed`)
  2. `Fee Structure 2027-28` (live formulas for 3-term split and estimated 1st-year totals + transport slabs & notes)
  3. `Timetables 2027-28` (all 8 grades: Nursery through Class 5, Monday–Saturday)

*(Keep this spreadsheet **private** to school staff so parent phone numbers and student info are never exposed publicly.)*

## Connect Website Form → This Sheet (Takes 60 Seconds)

1. Open your sheet: https://docs.google.com/spreadsheets/d/19vAm6zUWa8MYXY8SUmYarLItP_austJV8jfUDfN43_8/edit
2. Click **Extensions → Apps Script**.
3. Replace the starter code with the contents of [`google-apps-script.gs`](../google-apps-script.gs) and click **Save**.
4. Click **Deploy → New deployment** → choose type **Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Click **Deploy**, authorize once, and copy the **Web app URL** (ends with `/exec`).
6. Open **Pages CMS** → **Contact & Location** → paste that URL into **Admission Google Sheet Web App URL** (`contact.admissionWebhookUrl` in `content.json`) and save!

Once saved, every submission on **Apply for Admission** appends a new row straight into **`Admissions 2027-28`** automatically, while parents also get instant **Send Details on WhatsApp** and **Download Application (CSV)** buttons.
