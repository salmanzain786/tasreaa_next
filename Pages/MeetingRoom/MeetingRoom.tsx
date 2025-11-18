const heroImage = "/images/group-people-working-out-business-plan-office_1.jpg";
const heroImage2 = "/images/12e44688-8959-486f-9d2d-08e23f75c73d.jpeg";
const heroImage3 = "/images/d5c2dbcd-684a-4a1e-ada8-3f188c040559.jpeg";
const heroImage4 = "/images/835becfa-664e-4196-8d41-3e5f356ab5ae.jpeg";
const Image1 = "/images/img-234324.png";


import Carousel from './Components/Carousel';
import CarouselItem from './Components/CarouselItem';
import ServiceSlider from './Components/ServiceSlider';
import LeftContent from './Components/LeftContent';
import LeftContent_CTA from './Components/LeftContent_CTA';

import RightContent from './Components/RightContent';
import TrustedCompanies from './Components/TrustedCompanies';
import Faqs from './Components/Faqs';
import ReviewSlider from './Components/ReviewSlider';
import CtaSection from './Components/CtaSection';
import "./MeetingRoom.css"
const sliderImg = "/images/sliderImg.png";
const icon6 = "/images/icon6.png";
const icon7 = "/images/icon7.png";
const icon8 = "/images/icon8.png";
const icon9 = "/images/icon9.png";
const icon10 = "/images/icon10.png";
const icon11 = "/images/icon11.png";
const icon12 = "/images/icon12.png";
const icon13 = "/images/icon13.png";
const icon14 = "/images/icon14.png";
const icon15 = "/images/icon15.png";
const icon16 = "/images/icon16.png";
const icon17 = "/images/icon17.png";
const icon18 = "/images/icon18.png";
const icon19 = "/images/icon19.png";
const icon20 = "/images/icon20.png";
const icon21 = "/images/icon21.png";
const icon22 = "/images/icon22.png";
const icon23 = "/images/icon23.png";
const img_81523 = "/images/img-81523.png";
const img_237648734 = "/images/img-237648734.png";
const img_82374 = "/images/img-82374.png";
const img_8234 = "/images/img-8234.png";
const img_0998675 = "/images/img-0998675.png";
const img_162376 = "/images/img-162376.png";
const img_2967513 = "/images/img-2967513.png";
const img_237464 = "/images/img-237464.png";
const hugeicons_tick = "/images/hugeicons_tick.png";
const img_962374 = "/images/img-962374.png";
const img_263746324 = "/images/img-263746324.png";
import Helmet from 'react-helmet';

const MeetingRoom = () => {
    return (
        <>
            <Helmet>
                <link rel="canonical" href="https://tasreea.ae/business-center" />
            </Helmet>
            <Carousel>
                <CarouselItem image={heroImage} is_active={true} heading="Meeting Rooms." content="There are thousands of reasons you might want a place to meet. Thankfully, we’ve got a wide
                  choice of over 10,000 meeting rooms on offer. From small rooms to boardrooms and large
                  conference facilities. Book the meeting room you require, for as long as you need, in just
                  minutes."/>

                <CarouselItem image={heroImage2} heading="Interview Rooms" content="There are thousands of reasons you might want a place to meet. Thankfully, we’ve got a wide choice of over 10,000 meeting rooms on offer. From small rooms to boardrooms and large conference facilities. Book the meeting room you require, for as long as you need, in just minutes." />

                <CarouselItem image={heroImage3} heading="Training Rooms" content="There are thousands of reasons you might want a place to meet. Thankfully, we’ve got a wide choice of over 10,000 meeting rooms on offer. From small rooms to boardrooms and large conference facilities. Book the meeting room you require, for as long as you need, in just minutes." />

                <CarouselItem image={heroImage4} heading="Virtual Office" content="There are thousands of reasons you might want a place to meet. Thankfully, we’ve got a wide choice of over 10,000 meeting rooms on offer. From small rooms to boardrooms and large conference facilities. Book the meeting room you require, for as long as you need, in just minutes." />
            </Carousel>

            <ServiceSlider
                MainHeading="Space to meet, share and collaborate"
                MainDesc='Meeting rooms to suit any purpose, anywhere in the world. Available by the hour, the day – or as long as you need.'
                Search={false}
                slides={[
                    {
                        image: sliderImg,
                        title: 'Meeting Room',
                        description: 'Perfect Places to meet, collaborate and interview. Available by the hour with our on-site team to support you.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Conference Room',
                        description: 'Spacious and modern conference rooms to suit your needs. Flexible booking options available.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Private Office',
                        description: 'Private spaces for individual or small team work. Book by the hour or day.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Meeting Room',
                        description: 'Perfect Places to meet, collaborate and interview. Available by the hour with our on-site team to support you.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Conference Room',
                        description: 'Spacious and modern conference rooms to suit your needs. Flexible booking options available.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Private Office',
                        description: 'Private spaces for individual or small team work. Book by the hour or day.',
                        buttonText: 'Book Now'
                    }
                ]} />


            <LeftContent
                image={Image1}
                heading="Meeting rooms for every purpose"
                content="Our wide choice of meeting rooms means you can hire the perfect room in any of our locations to suit your needs. We have large boardrooms and conference rooms where you can host events, and more intimate rooms where you can interview candidates, collaborate with your team or impress clients. We even have purpose-built training spaces, professionally equipped with everything you’ll need."
                bullets={[
                    { icon: icon6, text: "Fully-equipped meeting rooms of any size, by the hour, day or as long as you need" },
                    { icon: icon7, text: "Hire meeting rooms in any major city, town or transport hub (including airports)" },
                    { icon: icon8, text: "Event rooms, boardrooms, training rooms, interview rooms and more" },
                    { icon: icon9, text: "Comfortable and professional, with customisable layouts and furniture" },
                    { icon: icon10, text: "Book 10,000+ meeting rooms via the Regus app, in advance or on the day" },
                    { icon: icon11, text: "Our experienced team are on hand to help you book the perfect space" }
                ]}
            />


            <RightContent
                image={img_263746324}
                heading="The benefits of meeting room hire"
                content="When you hire a meeting room we’ll make sure you’re well looked after. Let us know if you require additional equipment and we’ll arrange it on your behalf. Our on-site team will prepare your room, ensure everything runs smoothly, and will offer a warm, friendly welcome to your guests at reception."
                bullets={[
                    { icon: icon12, text: "Flat-screen TVs, projectors, whiteboards and flipcharts" },
                    { icon: icon13, text: "Configure your meeting room your way" },
                    { icon: icon14, text: "Business-grade WiFi and tech equipment" },
                    { icon: icon15, text: "Access to breakout areas as required" },
                    { icon: icon16, text: "Pay-as-you-go barista style coffee machine in every room" },
                    { icon: icon17, text: "Optional catering services available" }
                ]}
            />


            <LeftContent
                image={img_962374}
                heading="Meeting rooms designed for success"
                content="Our meeting rooms are designed to drive success – whether you’re selling an idea to an existing client, or impressing a new one. We’re here to make your training sessions, board meetings, interviews and conferences run as smoothly as possible, with all the space, solutions and support you need."
                bullets={[
                    { icon: icon18, text: "Hire meeting rooms closer to your clients’ offices" },
                    { icon: icon19, text: "Host regular collaboration sessions with your team" },
                    { icon: icon20, text: "Hold effective off-site board and leadership meetings" },
                    { icon: icon21, text: "Pitch effectively with professional AV facilities" },
                    { icon: icon22, text: "Impress top talent with comfortable interview rooms" },
                    { icon: icon23, text: "Create useful overflow space for your business" }
                ]}
            />

            <RightContent
                image={img_81523}
                heading="Meeting rooms, ready to go"
                content="Book one of our meeting rooms and you can access a range of services and solutions to make your meeting or event a success, from catering to audiovisual equipment. Book in advance and we'll ensure everything is in place and ready to use on the day."
                link="Book a meeting room >"
            />

            <TrustedCompanies />


            <Faqs
                faqItems={[
                    {
                        question: "What's included?",
                        answer: "Our meeting rooms include high-speed WiFi, presentation equipment, whiteboards, and comfortable seating arrangements."
                    },
                    {
                        question: "What services do you offer as an extra?",
                        answer: "Additional services include catering, technical support, reception services, and extended hours access."
                    },
                    {
                        question: "How do I book a room?",
                        answer: "You can book a room through our online booking system, by phone, or by visiting our reception desk."
                    },
                    {
                        question: "Can I rearrange my layout?",
                        answer: "Yes, most rooms offer flexible furniture arrangements. Please let us know your preferred setup when booking."
                    },
                    {
                        question: "Will someone be there to greet my guests?",
                        answer: "Yes, our reception team will welcome your guests and direct them to your meeting room."
                    },
                    {
                        question: "Do you offer drinks or catering?",
                        answer: "Yes, we offer a variety of drink packages and catering options upon request."
                    },
                    {
                        question: "What happens if my meeting overruns, or I need the room for longer?",
                        answer: "You can extend your meeting time based on availability. Additional charges may apply."
                    },
                    {
                        question: "How early can I, or my guests, arrive for the meeting?",
                        answer: "You and your guests can arrive up to 15 minutes before your scheduled meeting time."
                    },
                    {
                        question: "What is your cancellation policy?",
                        answer: "Cancellations made 24 hours in advance are fully refundable. Late cancellations may incur a fee."
                    }
                ]}
            />

            <ReviewSlider
                name="Regus"
                destination="What is a training room?"
                review="Training rooms are much more than a space to sit and learn - they're dynamic and engaging environments created for maximum productivity, collaboration and idea sharing."
                slides={[
                    {
                        image: sliderImg,
                        title: 'Meeting Room',
                        description: 'Perfect Places to meet, collaborate and interview. Available by the hour with our on-site team to support you.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Conference Room',
                        description: 'Spacious and modern conference rooms to suit your needs. Flexible booking options available.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Private Office',
                        description: 'Private spaces for individual or small team work. Book by the hour or day.',
                        buttonText: 'Book Now'
                    }
                ]} />


            <LeftContent_CTA
                image={img_237648734}
                heading="Virtual Offices"
                content="A virtual office provides your business an address at any of our office locations worldwide, enabling you to build an instant presence, without the costs of a dedicated office. We can handle your mail and forward it on, take your calls, and you can easily book a meeting room or office when you’re in town."

            />

            <ServiceSlider
                MainHeading="Virtual office, real presence."
                MainDesc='Depending on how virtual or physical your presence needs to be, we have a package to suit your business.'
                Search={true}
                slides={[
                    {
                        image: sliderImg,
                        title: 'Meeting Room',
                        description: 'Perfect Places to meet, collaborate and interview. Available by the hour with our on-site team to support you.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Conference Room',
                        description: 'Spacious and modern conference rooms to suit your needs. Flexible booking options available.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Private Office',
                        description: 'Private spaces for individual or small team work. Book by the hour or day.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Meeting Room',
                        description: 'Perfect Places to meet, collaborate and interview. Available by the hour with our on-site team to support you.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Conference Room',
                        description: 'Spacious and modern conference rooms to suit your needs. Flexible booking options available.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Private Office',
                        description: 'Private spaces for individual or small team work. Book by the hour or day.',
                        buttonText: 'Book Now'
                    }
                ]} />

            <br />
            <LeftContent
                image={img_82374}
                heading="Enhance your business presence with a virtual office address"
                content="There are times when you don’t need a dedicated office, but still need a professional presence for your business at an office address. This is where a virtual office is invaluable. It allows you to build a business in any city at home or overseas, providing you with a virtual office address and access to workspace as you need, without the hassle of renting and managing dedicated office space."

            />

            <RightContent
                image={img_2967513}
                heading="The benefits of a virtual office"
                content="A virtual office is more than just a mailing address – it’s a base for your business at a recognised office with professional staff, workspace and facilities. It’s a fast, cost-effective way to build trust and credibility with customers and stakeholders, helping you take your business to the next level."
                bullets={[
                    { icon: hugeicons_tick, text: "Prestigious address: Build your image with an address in a prime business district or industry hub" },
                    { icon: hugeicons_tick, text: "Company registration: A virtual office can be used for company registration at home or abroad†" },
                    { icon: hugeicons_tick, text: "Cost-effective solution: Establish a business presence without the costs of a dedicated office" },
                    { icon: hugeicons_tick, text: "International expansion: A virtual office enables access to foreign markets and an instant local presence" },

                ]}
            />


            <LeftContent
                image={img_237464}
                heading="Who is a virtual office for?"
                content="A virtual office offers tangible advantages to companies of all sizes and stages of development, ranging from solo entrepreneurs to multinational corporations with a global presence."
                bullets={[
                    { icon: hugeicons_tick, text: "Startups: Project a professional business image, enhancing credibility from the outset" },
                    { icon: hugeicons_tick, text: "Small businesses: Establish international offices without the usual rental and staff expenses" },
                    { icon: hugeicons_tick, text: "Large enterprises: Set up offices at any location seamlessly, whether for employees, clients or customers" },
                    { icon: hugeicons_tick, text: "Individuals and freelancers: Work remotely while protecting your privacy and mail, and registering your company" },
                ]}
            />



            <RightContent
                image={img_8234}
                heading="What’s included in a Regus virtual office"
                content=" Our virtual office plans come with a number of benefits as standard. These include the following:"
                bullets={[
                    { icon: hugeicons_tick, text: "A business address that you can use on websites, letterheads and business cards" },
                    { icon: hugeicons_tick, text: "Business discounts from global suppliers and community networking events" },
                    { icon: hugeicons_tick, text: "Experienced receptionists and customer support teams ready to assist your business" },
                    { icon: hugeicons_tick, text: "Discounted airport lounge access, for working on the move" },
                    { icon: hugeicons_tick, text: "A range of mail handling services to ensure you never miss a letter" },
                    { icon: hugeicons_tick, text: "Access to meeting and office space on demand, with instant credits depending on your plan" },

                ]}
            />

            <LeftContent
                image={img_0998675}
                heading="It all starts with a business address"
                content="Whoever you are, wherever you’re based, a virtual office can bring real advantages. If you just need a business address to operate from, we have over 4000 locations to choose from."
                link="Business address >"
            />


            <RightContent
                image={img_162376}
                heading="Hello, can we help answer your calls?"
                content="If all you require from your virtual office is access to a local phone number and a professional call handler, we can help. We can answer calls using your company name, forward the call or take a message if you’re busy."
                link="Telephone Answering >"
            />


            <LeftContent
                image={img_162376}
                heading="Our virtual offices are flexible and adaptable to you"
                content="Whoever you are, wherever you’re based, a virtual office can bring real advantages. If you just need a business address to operate from, we have over 4000 locations to choose from."
                link="ENQUIRE NOW >"
            />

            <Faqs
                faqItems={[
                    {
                        question: "What's included?",
                        answer: "Our meeting rooms include high-speed WiFi, presentation equipment, whiteboards, and comfortable seating arrangements."
                    },
                    {
                        question: "What services do you offer as an extra?",
                        answer: "Additional services include catering, technical support, reception services, and extended hours access."
                    },
                    {
                        question: "How do I book a room?",
                        answer: "You can book a room through our online booking system, by phone, or by visiting our reception desk."
                    },
                    {
                        question: "Can I rearrange my layout?",
                        answer: "Yes, most rooms offer flexible furniture arrangements. Please let us know your preferred setup when booking."
                    },
                    {
                        question: "Will someone be there to greet my guests?",
                        answer: "Yes, our reception team will welcome your guests and direct them to your meeting room."
                    },
                    {
                        question: "Do you offer drinks or catering?",
                        answer: "Yes, we offer a variety of drink packages and catering options upon request."
                    },
                    {
                        question: "What happens if my meeting overruns, or I need the room for longer?",
                        answer: "You can extend your meeting time based on availability. Additional charges may apply."
                    },
                    {
                        question: "How early can I, or my guests, arrive for the meeting?",
                        answer: "You and your guests can arrive up to 15 minutes before your scheduled meeting time."
                    },
                    {
                        question: "What is your cancellation policy?",
                        answer: "Cancellations made 24 hours in advance are fully refundable. Late cancellations may incur a fee."
                    }
                ]}
            />

            <ReviewSlider
                name="Regus"
                destination="What is a training room?"
                review="”When it comes to your company’s official records, a registered office address is critical. Although it might not be your main place of business, a registered business address can have a significant impact on your success.”"
                slides={[
                    {
                        image: sliderImg,
                        title: 'Regus Magzine',
                        description: '9 conference rooms technology trends for today’s workplace.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Regus Magzine',
                        description: '9 conference rooms technology trends for today’s workplace.',
                        buttonText: 'Book Now'
                    },
                    {
                        image: sliderImg,
                        title: 'Regus Magzine',
                        description: '9 conference rooms technology trends for today’s workplace.',
                        buttonText: 'Book Now'
                    },
                ]} />


            <CtaSection />
        </>
    )
}

export default MeetingRoom;