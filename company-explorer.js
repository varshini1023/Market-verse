const sectors = [
    {
        name: "IT & TECHNOLOGY",
        icon: "💻",
        intro: "Bengaluru is one of India's leading technology hubs, developing software and digital solutions used around the world.",
        companies: [
            {
                name: "Infosys",
                what: "A global IT consulting and technology services company founded in India.",
                products: "IT consulting, software development, cloud computing, artificial intelligence and digital transformation.",
                contribution: "Creates technology solutions for businesses worldwide and contributes to India's software export industry."
            },
            {
                name: "Wipro",
                what: "A multinational technology services and consulting company.",
                products: "IT services, cybersecurity, cloud solutions, engineering and business process services.",
                contribution: "Supports digital transformation and creates employment opportunities in the technology sector."
            },
            {
                name: "Mphasis",
                what: "An IT company providing technology solutions, particularly for banking and financial services.",
                products: "Cloud services, application development, cybersecurity and digital transformation.",
                contribution: "Helps financial institutions modernize their technology systems and services."
            },
            {
                name: "TCS",
                what: "Tata Consultancy Services is a major global IT services and consulting company.",
                products: "Software development, IT consulting, cloud computing, AI and enterprise solutions.",
                contribution: "Provides technology services globally and contributes significantly to India's IT industry."
            }
        ]
    },
    {
        name: "BANKING & FINANCIAL TECHNOLOGY",
        icon: "🏦",
        intro: "Bengaluru has a strong financial technology ecosystem involving traditional banking, digital payments and investment platforms.",
        companies: [
            {
                name: "Canara Bank",
                what: "A major public sector bank established in 1906, with its headquarters in Bengaluru.",
                products: "Savings accounts, loans, deposits, internet banking and digital payment services.",
                contribution: "Supports individuals, businesses, agriculture and financial inclusion across India."
            },
            {
                name: "Razorpay",
                what: "An Indian financial technology company offering digital payment solutions.",
                products: "Payment gateway, payment links, subscriptions, business banking and payment processing.",
                contribution: "Helps businesses accept and manage digital payments."
            },
            {
                name: "PhonePe",
                what: "A digital payments and financial services platform founded in India.",
                products: "UPI payments, mobile recharges, bill payments, insurance and investment services.",
                contribution: "Promotes cashless transactions and makes digital payments accessible to millions."
            },
            {
                name: "Groww",
                what: "An Indian investment platform that helps people access financial markets.",
                products: "Stock investing, mutual funds, ETFs and other investment products.",
                contribution: "Makes investment services more accessible to individual investors."
            }
        ]
    },
    {
        name: "AEROSPACE & DEFENCE",
        icon: "✈️",
        intro: "Bengaluru is an important centre for India's aerospace, defence manufacturing and engineering industries.",
        companies: [
            {
                name: "HAL",
                what: "Hindustan Aeronautics Limited is a major Indian aerospace and defence company headquartered in Bengaluru.",
                products: "Aircraft, helicopters, aircraft engines, avionics and aerospace components.",
                contribution: "Strengthens India's aerospace and defence manufacturing capabilities."
            },
            {
                name: "BEL",
                what: "Bharat Electronics Limited is a government-owned aerospace and defence electronics company.",
                products: "Radars, communication equipment, electronic warfare systems and defence electronics.",
                contribution: "Supports India's defence technology and national security requirements."
            },
            {
                name: "BEML",
                what: "BEML Limited is an Indian public sector company involved in manufacturing heavy equipment.",
                products: "Mining equipment, metro coaches, defence vehicles and construction machinery.",
                contribution: "Supports infrastructure development, transportation and defence manufacturing."
            }
        ]
    },
    {
        name: "BIOTECHNOLOGY & HEALTHCARE",
        icon: "🧬",
        intro: "Bengaluru is a major biotechnology and healthcare research centre, supporting pharmaceutical innovation and medical development.",
        companies: [
            {
                name: "Biocon",
                what: "An Indian biopharmaceutical company headquartered in Bengaluru.",
                products: "Biologics, biosimilars, insulin and other pharmaceutical products.",
                contribution: "Supports affordable healthcare through biotechnology and pharmaceutical research."
            },
            {
                name: "Syngene International",
                what: "A contract research, development and manufacturing organisation based in Bengaluru.",
                products: "Drug discovery, research services, development and manufacturing support.",
                contribution: "Helps pharmaceutical and biotechnology companies develop new products."
            },
            {
                name: "Strides Pharma Science",
                what: "An Indian pharmaceutical company involved in developing and manufacturing medicines.",
                products: "Generic medicines, pharmaceutical formulations and speciality products.",
                contribution: "Contributes to the supply of medicines in domestic and international markets."
            }
        ]
    },
    {
        name: "AUTOMOBILES & ELECTRIC MOBILITY",
        icon: "🚗",
        intro: "Bengaluru has a growing automobile and electric mobility ecosystem, with manufacturing, engineering and clean transportation technologies.",
        companies: [
            {
                name: "Ather Energy",
                what: "An Indian electric vehicle company headquartered in Bengaluru.",
                products: "Electric scooters, battery technology, charging infrastructure and connected vehicle features.",
                contribution: "Promotes electric mobility and supports the development of cleaner transportation."
            },
            {
                name: "Toyota Kirloskar Motor",
                what: "An automobile manufacturer formed through a partnership between Toyota and the Kirloskar Group.",
                products: "Passenger cars, SUVs, hybrid vehicles and automotive technologies.",
                contribution: "Supports automobile manufacturing, employment and automotive technology development in Karnataka."
            },
            {
                name: "Bosch",
                what: "A global engineering and technology company with major operations in Bengaluru.",
                products: "Automotive components, mobility solutions, industrial technology and smart manufacturing systems.",
                contribution: "Supports automotive innovation, engineering research and industrial development."
            }
        ]
    },
    {
        name: "ELECTRONICS & SEMICONDUCTORS",
        icon: "🔌",
        intro: "Bengaluru plays an important role in India's electronics design, semiconductor research and telecommunications technology ecosystem.",
        companies: [
            {
                name: "Intel India",
                what: "The Indian operations of Intel, a global semiconductor and computing technology company.",
                products: "Processors, computing platforms, semiconductor research and software technologies.",
                contribution: "Supports semiconductor innovation, research and technology development in India."
            },
            {
                name: "Texas Instruments India",
                what: "The Indian operations of Texas Instruments, a global semiconductor company with major engineering operations in Bengaluru.",
                products: "Analog chips, embedded processors, semiconductor design tools and electronics components.",
                contribution: "Contributes to semiconductor research, engineering talent and electronics innovation."
            },
            {
                name: "Tejas Networks",
                what: "An Indian telecommunications equipment and networking company headquartered in Bengaluru.",
                products: "Optical networking equipment, broadband access systems and telecom solutions.",
                contribution: "Supports telecommunications infrastructure and digital connectivity."
            }
        ]
    },
    {
        name: "E-COMMERCE & DIGITAL SERVICES",
        icon: "🛒",
        intro: "Digital platforms have transformed how people shop, order food, access services and connect with businesses.",
        companies: [
            {
                name: "Flipkart",
                what: "One of India's major e-commerce companies, founded in Bengaluru.",
                products: "Online shopping, electronics, fashion, home products and digital marketplace services.",
                contribution: "Supports online retail, logistics, digital entrepreneurship and employment."
            },
            {
                name: "Swiggy",
                what: "An Indian technology platform headquartered in Bengaluru that provides food delivery and convenience services.",
                products: "Food delivery, restaurant discovery and quick-commerce services.",
                contribution: "Connects customers, restaurants, delivery partners and local businesses."
            },
            {
                name: "BigBasket",
                what: "An Indian online grocery and delivery company headquartered in Bengaluru.",
                products: "Groceries, fresh produce, household essentials and quick-commerce services.",
                contribution: "Connects consumers with grocery suppliers and supports digital retail."
            }
        ]
    },
    {
        name: "CONSUMER GOODS & LIFESTYLE",
        icon: "🛍️",
        intro: "Consumer goods companies develop products used in everyday life, from watches and food to personal care and wellness.",
        companies: [
            {
                name: "Titan Company",
                what: "An Indian lifestyle company and part of the Tata Group.",
                products: "Watches, jewellery, eyewear and fashion accessories.",
                contribution: "Supports Indian manufacturing, retail employment and lifestyle product innovation."
            },
            {
                name: "Britannia Industries",
                what: "One of India's major food companies, known for its bakery and packaged food products.",
                products: "Biscuits, bread, cakes, dairy products and packaged foods.",
                contribution: "Contributes to the food processing industry and large-scale consumer goods distribution."
            },
            {
                name: "Himalaya Wellness",
                what: "An Indian wellness and personal care company with roots in Bengaluru.",
                products: "Herbal healthcare, personal care, skincare and wellness products.",
                contribution: "Develops and markets wellness products for consumers in India and international markets."
            }
        ]
    }
];

const globalEvents = [
    {
        name: "World Economic Forum",
        icon: "🌍",
        what: "An annual international meeting that brings together leaders from government, business and civil society.",
        importance: "Discusses global economic growth, technology, employment, sustainability and major international challenges."
    },
    {
        name: "G20 Summit",
        icon: "🤝",
        what: "A meeting of leaders from major developed and emerging economies.",
        importance: "Discusses international economic cooperation, financial stability, trade and sustainable development."
    },
    {
        name: "COP Climate Conference",
        icon: "🌱",
        what: "An annual United Nations climate conference involving countries that participate in international climate agreements.",
        importance: "Focuses on climate change, emission reduction, climate finance and environmental protection."
    },
    {
        name: "CES",
        icon: "📱",
        what: "A major international consumer technology exhibition held annually in Las Vegas.",
        importance: "Showcases innovations in artificial intelligence, electronics, robotics, mobility and consumer technology."
    },
    {
        name: "Mobile World Congress",
        icon: "📡",
        what: "An international event focused on mobile technology and telecommunications, held in Barcelona.",
        importance: "Highlights developments in 5G, connectivity, smartphones, networks and digital services."
    },
    {
        name: "Hannover Messe",
        icon: "🏭",
        what: "A major international industrial technology trade fair held in Germany.",
        importance: "Showcases industrial automation, robotics, manufacturing, energy systems and smart factories."
    }
];

/* COMPANY EXPLORER STYLES */

const explorerStyles = document.createElement("style");

explorerStyles.textContent = `
    .company-hero {
        max-width: 1200px;
        margin: 45px auto 20px;
        padding: 55px 30px;
        text-align: center;
        background: linear-gradient(135deg, #101b32, #172b3d);
        border: 1px solid rgba(0, 255, 180, 0.2);
        border-radius: 18px;
        box-sizing: border-box;
    }

    .company-hero-tag {
        color: #00e6a0;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 3px;
        margin-bottom: 14px;
    }

    .company-hero h1 {
        color: #ffffff;
        font-size: clamp(32px, 5vw, 48px);
        margin: 0 0 16px;
    }

    .company-hero > p:last-child {
        color: #c2d0dc;
        max-width: 750px;
        margin: auto;
        line-height: 1.8;
        font-size: 16px;
    }

    .explorer-section {
        max-width: 1200px;
        margin: 35px auto 70px;
        padding: 0 30px;
        box-sizing: border-box;
    }

    #companyGrid {
        display: block !important;
        grid-template-columns: none !important;
        width: 100%;
    }

    .sector-section {
        display: block;
        margin-bottom: 55px;
    }

    .sector-heading {
        display: flex;
        align-items: center;
        gap: 12px;
        color: #ffffff;
        font-size: 25px;
        margin: 0 0 10px;
        padding-bottom: 13px;
        border-bottom: 1px solid rgba(0, 230, 160, 0.3);
    }

    .sector-icon {
        font-size: 27px;
    }

    .sector-intro {
        color: #b8c6d3;
        line-height: 1.7;
        margin: 0 0 23px;
        font-size: 15px;
    }

    .sector-company-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
        align-items: stretch;
    }

    .sector-company-card {
        min-width: 0;
        padding: 23px;
        box-sizing: border-box;
        border-radius: 13px;
        background: linear-gradient(145deg, #142238, #101a2b);
        border: 1px solid rgba(0, 230, 160, 0.18);
        transition: transform 0.2s ease, border-color 0.2s ease;
    }

    .sector-company-card:hover {
        transform: translateY(-4px);
        border-color: #00e6a0;
    }

    .sector-company-card h3 {
        color: #00e6a0;
        font-size: 20px;
        margin: 0 0 15px;
    }

    .sector-company-card p {
        color: #c4d0dc;
        font-size: 14px;
        line-height: 1.65;
        margin: 0 0 13px;
        overflow-wrap: anywhere;
    }

    .sector-company-card p:last-child {
        margin-bottom: 0;
    }

    .sector-company-card strong {
        color: #ffffff;
    }

    .global-events-section {
        margin-top: 65px;
        padding-top: 35px;
        border-top: 1px solid rgba(0, 230, 160, 0.3);
    }

    .global-events-section > h2 {
        color: #ffffff;
        font-size: 30px;
        margin: 0 0 12px;
    }

    .global-events-intro {
        color: #b8c6d3;
        line-height: 1.7;
        margin-bottom: 25px;
    }

    .global-event-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
    }

    .global-event-card {
        padding: 23px;
        box-sizing: border-box;
        background: #142238;
        border: 1px solid rgba(0, 230, 160, 0.18);
        border-radius: 13px;
    }

    .global-event-card h3 {
        color: #00e6a0;
        font-size: 19px;
        margin: 0 0 14px;
    }

    .global-event-card p {
        color: #c4d0dc;
        font-size: 14px;
        line-height: 1.65;
        margin: 0 0 12px;
    }

    .global-event-card p:last-child {
        margin-bottom: 0;
    }

    .global-event-card strong {
        color: #ffffff;
    }

    @media (max-width: 900px) {
        .sector-company-grid,
        .global-event-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 600px) {
        .company-hero {
            margin: 25px 15px 15px;
            padding: 38px 20px;
        }

        .explorer-section {
            padding: 0 16px;
        }

        .sector-company-grid,
        .global-event-grid {
            grid-template-columns: 1fr;
        }
        .back-home-link {
        color: rgb(255, 255, 255);
      text-decoration: none;
      font-weight: 600;
     }

      .back-home-link:hover {
      color: #ffffff;
}
        .sector-heading {
            font-size: 21px;
        }

        .global-events-section > h2 {
            font-size: 25px;
        }
    }
`;

document.head.appendChild(explorerStyles);


/* DISPLAY COMPANY SECTORS */

const companyGrid = document.getElementById("companyGrid");

if (companyGrid) {
    companyGrid.innerHTML = `
        ${sectors.map(sector => `
            <section class="sector-section">
                <h2 class="sector-heading">
                    <span class="sector-icon">${sector.icon}</span>
                    ${sector.name}
                </h2>

                <p class="sector-intro">${sector.intro}</p>

                <div class="sector-company-grid">
                    ${sector.companies.map(company => `
                        <article class="sector-company-card">
                            <h3>${company.name}</h3>

                            <p>
                                <strong>About:</strong>
                                ${company.what}
                            </p>

                            <p>
                                <strong>Products & Services:</strong>
                                ${company.products}
                            </p>

                            <p>
                                <strong>Contribution:</strong>
                                ${company.contribution}
                            </p>
                        </article>
                    `).join("")}
                </div>
            </section>
        `).join("")}

        <section class="global-events-section">
            <h2>🌐 Important Global Business & Technology Events</h2>

            <p class="global-events-intro">
                These international events bring together governments,
                companies, researchers and industry leaders to discuss
                economic development, business, technology and global issues.
            </p>

            <div class="global-event-grid">
                ${globalEvents.map(event => `
                    <article class="global-event-card">
                        <h3>${event.icon} ${event.name}</h3>

                        <p>
                            <strong>About:</strong>
                            ${event.what}
                        </p>

                        <p>
                            <strong>Importance:</strong>
                            ${event.importance}
                        </p>
                    </article>
                `).join("")}
            </div>
        </section>
    `;
}