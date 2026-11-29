/**
 * 01-custom-validators.js: AI-ით გენერირებული Custom ვალიდაციები
 */
const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },

  // 1. Regex ვალიდაცია (საქართველოს ტელეფონის ფორმატი: +9955XXXXXXXX)
  phone: {
    type: String,
    required: [true, 'ტელეფონის ნომერი სავალდებულოა'],
    validate: {
      validator: function(v) {
        return /^\+995[57]\d{8}$/.test(v);
      },
      message: props => `${props.value} არ არის ვალიდური ქართული მობილურის ნომერი! ფორმატი: +9955XXXXXXXX ან +9957XXXXXXXX`
    }
  },

  // 2. პირადი ნომრის ვალიდაცია (ზუსტად 11 ციფრი)
  personalId: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^\d{11}$/.test(v);
      },
      message: 'პირადი ნომერი უნდა შედგებოდეს ზუსტად 11 ციფრისგან!'
    }
  },

  accountType: {
    type: String,
    enum: ['individual', 'company'],
    default: 'individual'
  },

  // 3. პირობითი ვალიდაცია (Conditional Validation):
  // თუ accountType არის 'company', მაშინ companyTaxId სავალდებულო ხდება!
  companyTaxId: {
    type: String,
    validate: {
      validator: function(v) {
        if (this.accountType === 'company') {
          return typeof v === 'string' && v.trim().length === 9;
        }
        return true;
      },
      message: 'კომპანიის შემთხვევაში საიდენტიფიკაციო კოდი (9 ციფრი) სავალდებულოა!'
    }
  }
});

const Applicant = mongoose.model('Applicant', applicantSchema);

console.log("=== AI-ს მიერ შემუშავებული Custom Validators ტესტი ===");

// ტესტი 1: არასწორი მონაცემების ვალიდაცია
const invalidDoc = new Applicant({
  fullName: "დავითი",
  phone: "123456",             // არასწორი ნომერი
  personalId: "0100",           // მოკლე პირადი ნომერი
  accountType: "company"        // companyTaxId აკლია!
});

const error = invalidDoc.validateSync();
if (error) {
  console.log("\n❌ ვალიდაციის დაჭერილი შეცდომები (მოსალოდნელია):");
  Object.keys(error.errors).forEach(field => {
    console.log(`  - [${field}]: ${error.errors[field].message}`);
  });
}

// ტესტი 2: სწორი მონაცემები
const validDoc = new Applicant({
  fullName: "დავით კაკაბაძე",
  phone: "+995599001122",
  personalId: "01024012345",
  accountType: "company",
  companyTaxId: "405123456"
});

const validResult = validDoc.validateSync();
console.log("\n✅ სწორი დოკუმენტის შემოწმება (შეცდომები):", validResult ? validResult : "არცერთი! ვალიდაცია წარმატებულია.");
