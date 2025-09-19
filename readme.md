# Brave Pink Hero Green - Duotone Filter

A web-based image generator created as a symbol of digital solidarity with the **17+8 People's Demands** protest movement in Indonesia. This tool allows anyone to easily apply the iconic pink and green duotone filter to their photos, coloring the movement for social and political reform.

---

## Demo

**Initial Upload View:**
![Uploader View](assets/uploader-viewer.png)

**Processed Image View:**
![Result View](assets/result-view.png)

---

## Background: The 17+8 Demands Movement

In late August 2025, Indonesia saw a significant wave of public demonstrations driven by widespread discontent over political ethics, economic policies, and state violence. This movement crystallized into a set of clear objectives known as the **"17+8 Tuntutan Rakyat" (17+8 People's Demands)**, a list of urgent reforms with specific deadlines.

This duotone filter emerged as a powerful visual symbol of this movement:
-   **Brave Pink:** Inspired by the courage of a woman in a pink headscarf who became a prominent figure in the protests.
-   **Hero Green:** A tribute to an online motorcycle taxi driver (identifiable by their green jackets), who tragically became a victim of violence during the demonstrations.

By applying this filter, users express their solidarity and amplify the call for justice and systemic change. This web application was built to make participation in this digital movement accessible to everyone.

### The Complete 17+8 People's Demands

The demands are divided into two timelines for completion:

#### **17 Demands within 1 Week (Deadline: September 5, 2025):**

**For President Prabowo:**
1.  Withdraw the Indonesian National Armed Forces (TNI) from civilian security roles and ensure no criminalization of protestors.
2.  Form an Independent Investigation Team for the cases of Affan Kurniawan, Umar Amarudin, and all victims of state violence during the August 28-30 demonstrations, with a clear and transparent mandate.

**For the House of Representatives (DPR):**
3.  Freeze salary/allowance increases for DPR members and cancel new facilities, including pensions.
4.  Publish transparent budget reports regarding salaries, allowances, housing, and other DPR facilities.
5.  Urge the DPR's Honorary Council to investigate problematic members, including those under investigation by the Corruption Eradication Commission (KPK).

**For Political Party Chairpersons:**
6.  Dismiss or impose strict sanctions on DPR cadres who act unethically and provoke public anger.
7.  Announce party commitments to side with the people amidst the crisis.
8.  Involve party cadres in public dialogues with students and civil society.

**For the Indonesian National Police (Polri):**
9.  Release all detained protestors.
10. Cease police violence and adhere to existing crowd control Standard Operating Procedures (SOPs).
11. Arrest and transparently prosecute members and commanders who committed or ordered acts of violence and violated the law.

**For the Indonesian National Armed Forces (TNI):**
12. Immediately return to the barracks and cease involvement in civilian security.
13. Enforce internal discipline to prevent TNI members from taking over Polri's functions.
14. Publicly commit that the TNI will not enter the civilian sphere during the democratic crisis.

**For Ministries in the Economic Sector:**
15. Ensure fair wages for the entire workforce.
16. Take emergency measures to prevent mass layoffs and protect contract workers.
17. Open dialogue with labor unions for solutions regarding minimum wage and outsourcing.

#### **8 Demands within 1 Year (Deadline: August 31, 2026):**

1.  Thoroughly clean up and reform the DPR, including auditing members, raising membership requirements, establishing KPIs for performance evaluation, and abolishing special privileges.
2.  Reform political parties and strengthen executive oversight by publishing financial reports and ensuring the proper functioning of the opposition.
3.  Draft a fairer tax reform plan.
4.  Pass and enforce the Asset Forfeiture Bill for Corruptors.
5.  Reform the leadership and systems within the police force to be professional and humane.
6.  The TNI returns to the barracks without exception.
7.  Strengthen the National Commission on Human Rights (Komnas HAM) and other independent supervisory institutions.
8.  Review economic and labor sector policies, such as National Strategic Projects (PSN), the Omnibus Law on Job Creation (UU Cipta Kerja), and the governance of Danantara.

---

## How to Use the Application

The application is designed to be simple and intuitive.

1.  **Open the Web Page:** Simply open the `index.html` file in your web browser.
2.  **Upload an Image:** You can either:
    -   Drag and drop an image file directly onto the designated area.
    -   Click the "Choose Image" button to select a file from your device.
3.  **Process:** The application will automatically apply the duotone filter.
4.  **Customize (Optional):** Use the "Reverse duotone" toggle to switch the pink and green colors.
5.  **Download:** Click the "Download Image" button to save the final picture to your device.

---

## How It Works

This application is built entirely with **client-side web technologies (HTML, CSS, and JavaScript)**. No images are uploaded to a server, ensuring user privacy.

1.  **HTML:** Provides the basic structure, including the file input, canvas, and control buttons.
2.  **CSS:** Styles the application with a clean, modern, and responsive dark-theme design.
3.  **JavaScript & HTML Canvas:** This is the core of the application.
    -   It handles file uploads and the drag-and-drop functionality.
    -   The uploaded image is drawn onto an HTML `<canvas>` element.
    -   A script iterates through every pixel of the image, calculating its brightness (luminance).
    -   This brightness value is then mapped to a new color along a gradient from dark green (for shadows) to bright pink (for highlights). This technique, known as **duotone gradient mapping**, preserves the original image's detail and contrast while applying the new color scheme.
    -   The final, modified image is displayed on the canvas and made available for download.