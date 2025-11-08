# CURA Healthcare Service - Selenium Automation Testing

![Selenium](https://img.shields.io/badge/Selenium-43B02A?style=for-the-badge&logo=selenium&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

## 📋 Project Overview

This project contains automated test scripts for the **CURA Healthcare Service** web application using Selenium WebDriver with JavaScript. The automation covers the complete appointment booking workflow, including login, form filling, and submission.

**Website Under Test:** [https://katalon-demo-cura.herokuapp.com/](https://katalon-demo-cura.herokuapp.com/)

## ✨ Features

The automation script covers the following functionalities:

- ✅ User login with credentials
- ✅ Random facility selection from dropdown
- ✅ Hospital readmission checkbox interaction
- ✅ Random healthcare program selection (Medicare/Medicaid/None)
- ✅ Dynamic date selection for visit appointments
- ✅ Random comment generation
- ✅ Appointment booking submission
- ✅ Confirmation page verification

## 🛠️ Technologies Used

- **Selenium WebDriver** - Browser automation
- **JavaScript (Node.js)** - Programming language
- **selenium-webdriver** - NPM package for Selenium

## 📦 Prerequisites

Before running this project, make sure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: [https://nodejs.org/](https://nodejs.org/)

2. **Google Chrome Browser**
   - Latest version recommended

3. **ChromeDriver**
   - Will be automatically managed by selenium-webdriver

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cura-healthcare-automation.git
   cd cura-healthcare-automation
   ```

2. **Install dependencies**
   ```bash
   npm install selenium-webdriver
   ```

## 📂 Project Structure

```
cura-healthcare-automation/
│
├── test.js                 # Main test script
├── package.json            # Node.js dependencies
├── README.md              # Project documentation
└── .gitignore             # Git ignore file
```

## 💻 Usage

Run the automation test with the following command:

```bash
node test.js
```

The script will:
1. Launch Chrome browser
2. Navigate to CURA Healthcare website
3. Perform login
4. Fill out the appointment form with random data
5. Submit the appointment
6. Display confirmation
7. Close the browser

## 🔑 Test Credentials

The application uses the following default credentials:

- **Username:** `John Doe`
- **Password:** `ThisIsNotAPassword`

## 📝 Test Case Details

### Test Scenario: Make Appointment

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Navigate to homepage | Homepage loads successfully |
| 2 | Click "Make Appointment" | Redirects to login page |
| 3 | Enter username and password | Credentials accepted |
| 4 | Click Login button | Redirects to appointment page |
| 5 | Select facility | Facility selected from dropdown |
| 6 | Check hospital readmission | Checkbox is checked |
| 7 | Select healthcare program | Radio button is selected |
| 8 | Enter visit date | Date is populated in the field |
| 9 | Enter comment | Comment is added to textarea |
| 10 | Click Book Appointment | Appointment confirmation displayed |

## 🎲 Random Data Generation

The script includes functions to generate random test data:

- **Facility Selection**: Randomly chooses from Tokyo, Hongkong, or Seoul centers
- **Healthcare Program**: Randomly selects Medicare, Medicaid, or None
- **Visit Date**: Generates a random date within the next 30 days
- **Comment**: Selects from predefined realistic appointment comments

## 📊 Console Output

The script provides detailed console logs for each action:

```
Login successful!
Selected Facility: Tokyo CURA Healthcare Center
Hospital Readmission: Checked
Selected Healthcare Program: Medicare
Visit Date: 15/12/2025
Comment: I need a routine checkup for my health condition.
Appointment booking submitted!
Confirmation: Appointment Confirmation
Test completed and browser closed.
```

## 🔧 Customization

You can customize the test by modifying:

- **Facilities array**: Add or remove healthcare centers
- **Healthcare programs**: Modify available program options
- **Date range**: Adjust the random date generation range
- **Comments**: Add custom comment templates
- **Wait times**: Adjust `driver.sleep()` durations

## ⚠️ Error Handling

The script includes:
- Try-catch-finally block for robust error handling
- Automatic browser cleanup even if test fails
- Console error messages for debugging

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/cura-healthcare-automation](https://github.com/yourusername/cura-healthcare-automation)

## 🙏 Acknowledgments

- [Katalon](https://katalon.com/) for providing the demo healthcare application
- [Selenium WebDriver](https://www.selenium.dev/) for browser automation tools
- [Node.js](https://nodejs.org/) community for excellent documentation

---

⭐ **If you find this project helpful, please give it a star!** ⭐
