const express = require('express');
const mongoose = require("mongoose");
const Product = require('./productModel');
const app = express();

app.use(express.json()); // Add this line

const PORT = process.env.PORT || 8400;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

const MONGO_URL = "mongodb+srv://HeroSam03:HeroSam03@cluster0.lyvvdvp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(MONGO_URL)
.then(() => {
    console.log("MongoDB Connected.. ")
    app.listen(PORT, () => {
        console.log(`Server running on ${PORT}`)
    })
})


const drugs = [
    {
        "id": 1,
        "name": "Adrenaline (Epinephrine)",
        "indication": "Cardiac arrest, anaphylaxis",
        "dose": "10 mcg/kg IV/IO (1:10,000) in cardiac arrest",
        "route": ["IV", "IO"],
        "notes": "Repeat every 3–5 mins in cardiac arrest",
        "category": "emergency"
    },
    {
        "id": 2,
        "name": "Amiodarone",
        "indication": "Ventricular fibrillation, tachycardia",
        "dose": "5 mg/kg IV/IO over 20–60 min",
        "route": ["IV", "IO"],
        "notes": "Max total dose 15 mg/kg/day",
        "category": "emergency"
    },
    {
        "id": 3,
        "name": "Atropine",
        "indication": "Bradycardia",
        "dose": "0.02 mg/kg IV/IO",
        "route": ["IV", "IO"],
        "notes": "Min dose 0.1 mg, max 0.5 mg per dose",
        "category": "emergency"
    },
    {
        "id": 4,
        "name": "Adenosine",
        "indication": "Supraventricular tachycardia",
        "dose": "0.1 mg/kg rapid IV push",
        "route": ["IV"],
        "notes": "Max 6 mg for first dose",
        "category": "emergency"
    },
    {
        "id": 5,
        "name": "Calcium Gluconate",
        "indication": "Hyperkalemia, hypocalcemia",
        "dose": "0.5 ml/kg of 10% solution IV over 5–10 min",
        "route": ["IV"],
        "notes": "Use slow infusion",
        "category": "emergency"
    },
    {
        "id": 6,
        "name": "Glucose 10%",
        "indication": "Hypoglycemia",
        "dose": "5 ml/kg IV bolus",
        "route": ["IV"],
        "notes": "Recheck glucose after dose",
        "category": "emergency"
    },
    {
        "id": 7,
        "name": "Hydrocortisone",
        "indication": "Adrenal insufficiency, anaphylaxis",
        "dose": "2 mg/kg IV bolus",
        "route": ["IV"],
        "notes": "Max dose 100 mg",
        "category": "emergency"
    },
    {
        "id": 8,
        "name": "Salbutamol",
        "indication": "Asthma, bronchospasm",
        "dose": "2.5 mg nebulized (children), 5 mg (adults)",
        "route": ["Inhalation"],
        "notes": "Can be repeated every 20 mins",
        "category": "respiratory"
    },
    {
        "id": 9,
        "name": "Ipratropium Bromide",
        "indication": "Asthma, COPD",
        "dose": "250 mcg nebulized",
        "route": ["Inhalation"],
        "notes": "Give with salbutamol for severe attacks",
        "category": "respiratory"
    },
    {
        "id": 10,
        "name": "Cefotaxime",
        "indication": "Sepsis, meningitis",
        "dose": "50 mg/kg IV/IM every 6–8 hrs",
        "route": ["IV", "IM"],
        "notes": "Broad-spectrum antibiotic",
        "category": "antibiotic"
    },
    {
        "id": 11,
        "name": "Ceftriaxone",
        "indication": "Sepsis, pneumonia, meningitis",
        "dose": "50–80 mg/kg/day IV/IM",
        "route": ["IV", "IM"],
        "notes": "Avoid in neonates with jaundice",
        "category": "antibiotic"
    },
    {
        "id": 12,
        "name": "Amoxicillin",
        "indication": "Bacterial infections",
        "dose": "40 mg/kg/day PO in divided doses",
        "route": ["PO"],
        "notes": "Avoid in penicillin allergy",
        "category": "antibiotic"
    },
    {
        "id": 13,
        "name": "Azithromycin",
        "indication": "Respiratory tract infections",
        "dose": "10 mg/kg day 1, then 5 mg/kg daily",
        "route": ["PO"],
        "notes": "Once daily dosing",
        "category": "antibiotic"
    },
    {
        "id": 14,
        "name": "Metronidazole",
        "indication": "Anaerobic bacterial infections",
        "dose": "7.5 mg/kg IV/PO every 8 hrs",
        "route": ["IV", "PO"],
        "notes": "Avoid alcohol during treatment",
        "category": "antibiotic"
    },
    {
        "id": 15,
        "name": "Gentamicin",
        "indication": "Neonatal sepsis",
        "dose": "7.5 mg/kg IV/IM daily",
        "route": ["IV", "IM"],
        "notes": "Monitor kidney function",
        "category": "antibiotic"
    },
    {
        "id": 16,
        "name": "Diazepam",
        "indication": "Seizures, status epilepticus",
        "dose": "0.2–0.5 mg/kg IV slowly",
        "route": ["IV", "Rectal"],
        "notes": "Max 10 mg/dose",
        "category": "neurology"
    },
    {
        "id": 17,
        "name": "Midazolam",
        "indication": "Seizures, sedation",
        "dose": "0.1–0.2 mg/kg IV/IM",
        "route": ["IV", "IM", "Buccal"],
        "notes": "Rapid onset",
        "category": "neurology"
    },
    {
        "id": 18,
        "name": "Morphine",
        "indication": "Severe pain",
        "dose": "0.1–0.2 mg/kg IV slowly",
        "route": ["IV"],
        "notes": "Monitor respiration",
        "category": "pain relief"
    },
    {
        "id": 19,
        "name": "Paracetamol",
        "indication": "Fever, mild pain",
        "dose": "15 mg/kg PO/IV every 4–6 hrs",
        "route": ["PO", "IV"],
        "notes": "Max 60 mg/kg/day",
        "category": "pain relief"
    },
    {
        "id": 20,
        "name": "Ibuprofen",
        "indication": "Fever, inflammation",
        "dose": "10 mg/kg PO every 6–8 hrs",
        "route": ["PO"],
        "notes": "Avoid in dehydration",
        "category": "pain relief"
    }
]

// Home route
app.get('/', (req, res) => {
    res.json('Welcome to the Emergency Drugs API');
});

// Get antibiotics
app.get('/drugs/antibiotic', (req, res) => {
    const antibiotic = drugs.filter((each) => each.category == "antibiotic");
    res.json(antibiotic);
});

// Get only names
app.get('/drugs/names', (req, res) => {
    // const drugNames = drugs.map((each) => (
    //    return each.name.toLowerCase()
    // ));
    // res.json(drugNames);

    const drugNames = drugs.map((each) => {
        return each.name.toLowerCase()
    })
    res.json(drugNames);
});
app.post('/drugs/by-category', (req, res) => {

    const { category } = req.body || {};

    if (!category) {
        return res.json({message: "Please enter a category"});
    }

    const drugCategories = drugs.filter((each) => {
        return each.category == category
    })

    res.json(drugCategories);
});

app.get("/drugs/names-maufactures", (req, res) => {

    const drugNameAndManufacruras = drugs.map((each) => {
        return {
            drugName: each.name,
            mamufactures: each.mamufactures
        }
    })

    res.json(drugNameAndManufacruras)
});

app.get("/drugs/prespirction", (req, res) => {
    const prespribeDrug = drugs.filter((each) => {
        return each.ispresprited == true
    })

    res.json(prespribeDrug);
});

app.post("/drugs/manufacture-count", (req, res) => {
    const { mamufacturer } = req.body

    if (!mamufacturer) {
        return res.status(400).json({message: "Please add a new number"})
    }

    const mamufacturesCount = drugs.filter((each) => {
        return each.mamufacturer == mamufacturer
    })

    res.status().json(mamufacturesCount.length)


    res.status(200).json({
        message: "Success",
        count: mamufacturesCount.length,
        mamufacturesCount
    })
});

app.get("/all-product", async (req, res)=>{
    const allProducts = await Product.find()

    if(allProducts.length < 1){

    }

    res.status(200).json({
        message: "Success",
        allProducts
    })
})

app.post("/create-product", async (req, res)=>{
    const {name, price, image, quantity, inStock} = req.body

    if (!name | !price){
        return res.status(400).json({message: "Please enter all fields"})
    }

        const newProduct = new Product({ name, price, image, quantity, inStock })

    await newProduct.save()

    res.status(201).json({
        message: "Product created successfully",
        newProduct
    })
})



app.post("/one-product/:id", async (req, res)=>{
   const {id} = req.params

   const product = await Product.findById(id)

   if(!product){
    return res.status(404).json({message: "Product not found. "})
   }

   res.status(200).json({
    message: "Success",
    product
   })
})


app.put("/edit-product/:id", async (req, res)=>{
   const {id}  = req.params

   const {inStock, name, price, image, quantity} = req.body 

    const updatedProduct = await Product.findByIdAndUpdate(
    id,
    {inStock, name, price, image, quantity},
    {new: true}
    )

    res.status(201).json({
        message: "Success",
        updatedProduct 
    })
})

app.patch("/update-product/:id", async (req, res)=>{
    const {id} = req.params
    const {name, price} = req.body

   const exisistingProduct = await Product.findById(id)

   if(exisistingProduct){
    exisistingProduct.name = name
    exisistingProduct.price = price

    await exisistingProduct.save()

    return res.status(200).json({
        message: "Success",
        exisistingProduct
    })
   } else {
    res.status(404).json({ message: "Product not found"})
   }
})

app.delete("/delete-product/:id", async (req, res) => {
    const {id} = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully", deletedProduct });
})