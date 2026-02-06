import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        //sidebar
        langEn: "EN",
        langTh: "TH",
        btnHome: "Home",


        // Home
        test1: "Test 1",
        test1Desc: "Layout & Style",
        test2: "Test 2",
        test2Desc: "Connect API",
        test3: "Test 3",
        test3Desc: "Form & Table",

        // Layout & Style page
        layoutTitle: "Layout & Style",
        moveLeft: "Move Left",
        moveRight: "Move Right",

        moveShape: "Move shape",
        movePosition: "Move position",
        moveUp: "Move up",
        moveDown: "Move down",

        //form template
        formTitle: "Form & Table",
        textSelectAll: "Select All",
        btnDeleteSelected: "Delete Selected",
        btnReset: "Reset",
        btnSubmit: "Submit",
        btnUpdate: "Update",
        btnEdit: "Edit",
        btnDelete: "Delete",

        // form labels
        labelTitle: "Title",
        labelFirstname: "Firstname",
        labelLastname: "Lastname",
        labelBirthday: "Birthday",
        labelNationality: "Nationality",
        labelCitizenId: "Citizen ID",
        labelGender: "Gender",
          genderMale: "Male",
          genderFemale: "Female",
          genderUnsex: "Unsex",
        labelMobilePhone: "Mobile Phone",
        labelPassport: "Passport No",
        labelSalary: "Expected Salary",

        // table columns
        colName: "Name",
        colGender: "Gender",
        colNationality: "Nationality",
        colMobilePhone: "Mobile Phone",
        colManage: "Manage",


        //modal message
        deleteSuccessTitle: "Delete Successful",
        deleteSuccessContent: "Your information has been deleted successfully.",
        submitSuccessTitle: "Submit Successful",
        updateSuccessTitle: "Update Successful",

      },
    },
    th: {
      translation: {
        //sidebar
        langEn: "อังกฤษ",
        langTh: "ไทย",
        btnHome: "หน้าหลัก",

        // Home
        test1: "แบบทดสอบ 1",
        test1Desc: "เลย์เอาต์ & สไตล์",
        test2: "แบบทดสอบ 2",
        test2Desc: "เชื่อมต่อ API",
        test3: "แบบทดสอบ 3",
        test3Desc: "ฟอร์ม & ตาราง",

        // Layout & Style page
        layoutTitle: "การจัดการหน้าเว็บ",
        moveLeft: "เลื่อนซ้าย",
        moveRight: "เลื่อนขวา",

        moveShape: "เลื่อนรูปทรง",
        movePosition: "เลื่อนตำแหน่ง",

        moveUp: "เลื่อนขึ้น",
        moveDown: "เลื่อนลง", 
        
        //form template
        formTitle: "การจัดการหน้าฟอร์ม",
        textSelectAll: "เลือกทั้งหมด",
        btnDeleteSelected: "ลบที่เลือก",
        btnReset: "ล้างข้อมูล",
        btnSubmit: "ส่งข้อมูล",
        btnUpdate: "อัปเดต",
        btnEdit: "แก้ไข",
        btnDelete: "ลบ",

        // form labels
        labelTitle: "คำนำหน้า",
        labelFirstname: "ชื่อ",
        labelLastname: "นามสกุล",
        labelBirthday: "วันเกิด",
        labelNationality: "สัญชาติ",
        labelCitizenId: "เลขบัตรประชาชน",
        labelGender: "เพศ",
          genderMale: "ชาย",
          genderFemale: "หญิง",
          genderUnsex: "ไม่ระบุ",
        labelMobilePhone: "โทรศัพท์มือถือ",
        labelPassport: "พาสปอร์ต",
        labelSalary: "เงินเดือนที่คาดหวัง",

        // table columns
        colName: "ชื่อ-นามสกุล",
        colGender: "เพศ",
        colNationality: "สัญชาติ",
        colMobilePhone: "หมายเลขโทรศัพท์มือถือ",
        colManage: "จัดการ",

        //modal delete
        deleteSuccessTitle: "ลบข้อมูลสำเร็จ",
        deleteSuccessContent: "ข้อมูลของคุณถูกลบเรียบร้อยแล้ว",
        submitSuccessTitle: "ส่งข้อมูลเรียบร้อย",
        updateSuccessTitle: "อัปเดตข้อมูลเรียบร้อย",

      },
    },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
