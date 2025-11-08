import { By, Key, Builder, Browser } from "selenium-webdriver";

// Facility options
const facility = [
    "Tokyo CURA Healthcare Center", 
    "Hongkong CURA Healthcare Center", 
    "Seoul CURA Healthcare Center"
];

// Healthcare Program options
const healthcarePrograms = ["Medicare", "Medicaid", "None"];

// Random number generator
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

// Generate random date (within next 30 days)
function getRandomFutureDate() {
    const today = new Date();
    const randomDays = Math.floor(Math.random() * 30) + 1;
    const futureDate = new Date(today.getTime() + randomDays * 24 * 60 * 60 * 1000);
    
    const day = String(futureDate.getDate()).padStart(2, '0');
    const month = String(futureDate.getMonth() + 1).padStart(2, '0');
    const year = futureDate.getFullYear();
    
    return `${day}/${month}/${year}`;
}

// Generate random comment
function getRandomComment() {
    const comments = [
        "I need a routine checkup for my health condition.",
        "Please schedule my appointment in the morning.",
        "I have some concerns about my recent symptoms.",
        "Follow-up visit for previous consultation.",
        "Need medical advice regarding my treatment plan."
    ];
    return comments[Math.floor(Math.random() * comments.length)];
}

async function test_code_for_CURA_healthcare_service() {
    const driver = await new Builder().forBrowser(Browser.CHROME).build();
    
    try {
        await driver.manage().window().maximize();
        await driver.get("https://katalon-demo-cura.herokuapp.com/");
        
        // Click Make Appointment
        await driver.findElement(By.xpath("//a[@id='btn-make-appointment']")).click();
        await driver.sleep(2000);
        
        // Login
        await driver.findElement(By.xpath("//input[@id='txt-username']")).sendKeys("John Doe");
        await driver.sleep(1000);
        
        await driver.findElement(By.xpath("//input[@id='txt-password']")).sendKeys("ThisIsNotAPassword");
        await driver.sleep(1000);
        
        await driver.findElement(By.xpath("//button[@id='btn-login']")).click();
        await driver.sleep(2000);
        
        console.log("Login successful!");
        
        // Select Facility
        const randomFacilityIndex = getRandomNumber(0, 3);
        const selectedFacility = facility[randomFacilityIndex];
        await driver.findElement(By.xpath(`//select[@id='combo_facility']/option[text()='${selectedFacility}']`)).click();
        await driver.sleep(1000);
        console.log(`Selected Facility: ${selectedFacility}`);
        
        // Check Hospital Readmission
        await driver.findElement(By.xpath("//input[@id='chk_hospotal_readmission']")).click();
        await driver.sleep(1000);
        console.log("Hospital Readmission: Checked");
        
        // Select Healthcare Program (Radio Button)
        const randomProgramIndex = getRandomNumber(0, 3);
        const selectedProgram = healthcarePrograms[randomProgramIndex];
        
        // Fixed XPath for radio buttons
        await driver.findElement(By.xpath(`//input[@value='${selectedProgram}']`)).click();
        await driver.sleep(1000);
        console.log(`Selected Healthcare Program: ${selectedProgram}`);
        
        // Enter Visit Date
        const visitDate = getRandomFutureDate();
        const dateInput = await driver.findElement(By.xpath("//input[@id='txt_visit_date']"));
        await dateInput.clear();
        await dateInput.sendKeys(visitDate);
        await driver.sleep(1000);
        console.log(`Visit Date: ${visitDate}`);
        
        // Enter Comment
        const comment = getRandomComment();
        await driver.findElement(By.xpath("//textarea[@id='txt_comment']")).sendKeys(comment);
        await driver.sleep(1000);
        console.log(`Comment: ${comment}`);
        
        // Click Book Appointment button
        await driver.findElement(By.xpath("//button[@id='btn-book-appointment']")).click();
        await driver.sleep(3000);
        
        console.log("Appointment booking submitted!");
        
        // Verify appointment confirmation (optional)
        const confirmationText = await driver.findElement(By.xpath("//h2")).getText();
        console.log(`Confirmation: ${confirmationText}`);
        
        await driver.sleep(3000);
        
    } catch (error) {
        console.error("Error occurred during test execution:", error);
    } finally {
        await driver.quit();
        console.log("Test completed and browser closed.");
    }
}

// Execute the test
test_code_for_CURA_healthcare_service();