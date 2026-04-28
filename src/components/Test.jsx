import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
function Test() {
    return (
        <>
            <section className="top-bar-wrapper">
                <div className="container uw-container">
                    <div className="row align-items-center">
                        <div className="col-lg-9">
                            <div className="row g-0 summary-bar summary-row align-items-center text-start">
                                <div className="col-xl-9 col-lg-10 col-12">
                                    <div className="summary-bar-list">
                                        <div className="summary-item">
                                            <div className="label">Offer number</div>
                                            <div className="value">A2026-GM-19434</div>
                                        </div>
                                        <div className="summary-item input-group-item">
                                            <label htmlFor="Participants">
                                                <div className="label">Participants</div>
                                                <div className="value">
                                                    <input
                                                        type="number"
                                                        id="Participants"
                                                        name="participants"
                                                        className="form-control"
                                                        defaultValue={11}
                                                        min={0}
                                                    />
                                                </div>
                                            </label>
                                        </div>
                                        <div className="summary-item input-group-item">
                                            <label htmlFor="Date">
                                                <div className="label">Date</div>
                                                <div className="value">
                                                    <input
                                                        type="date"
                                                        id="Date"
                                                        name="date"
                                                        defaultValue="2018-07-22"
                                                        min="2018-01-01"
                                                        max="2018-12-31"
                                                        className="form-control"
                                                    />
                                                </div>
                                            </label>
                                        </div>
                                        <div className="summary-item input-group-item">
                                            <label htmlFor="Time">
                                                <div className="label">Time</div>
                                                <div className="value">
                                                    <input
                                                        type="time"
                                                        id="Time"
                                                        name="time"
                                                        className="form-control"
                                                    />
                                                </div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-2 col-12 text-md-end mt-2 mt-md-0">
                                    <div className="lang-box">
                                        <i className="bi bi-globe position-absolute top-50 translate-middle-y me-3 text-secondary" />
                                        <select className="form-select border-0 bg-light w-auto ms-md-auto">
                                            <option>English</option>
                                            <option>German</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="container uw-container">
                <div className="row">
                    {/* Main Content Area */}
                    <div className="col-lg-9 packages-item-wrapper">
                        <div className="packages-point-wrap">
                            {/* Section 1: Menus */}
                            <div className="packages-item-header">
                                <span className="checked">
                                    <i className="bi bi-check-circle" />
                                </span>
                                <div className="list-title-section">
                                    <h2 className="mb-2">Edition</h2>
                                    <div className="subtext">
                                        <p>Choose your GourmetMarathon Edition:</p>
                                    </div>
                                </div>
                            </div>
                            <div className="meal-price-tabs-wrapper">
                                <nav>
                                    <div
                                        className="nav meal-price-tabs"
                                        id="meal-price-tabs"
                                        role="tablist"
                                    >
                                        <button
                                            className="nav-link active"
                                            id="nav-home-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#tabs-premium"
                                            type="button"
                                            role="tab"
                                            aria-controls="tabs-premium"
                                            aria-selected="true"
                                        >
                                            <span className="price-tabs-dot" />
                                            Premium
                                        </button>
                                        <button
                                            className="nav-link"
                                            id="tabs-standard-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#tabs-standard"
                                            type="button"
                                            role="tab"
                                            aria-controls="tabs-standard"
                                            aria-selected="false"
                                        >
                                            <span className="price-tabs-dot" />
                                            Standard
                                        </button>
                                        <button
                                            className="nav-link"
                                            id="nav-flex-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#nav-flex"
                                            type="button"
                                            role="tab"
                                            aria-controls="nav-flex"
                                            aria-selected="false"
                                        >
                                            <span className="price-tabs-dot" />
                                            flex
                                        </button>
                                    </div>
                                </nav>
                                <div
                                    className="tab-content meal-price-tabs-content"
                                    id="meal-price-tabsContent"
                                >
                                    {/* Menu 1 */}
                                    <div
                                        className="tab-pane fade show active"
                                        id="tabs-premium"
                                        role="tabpanel"
                                        aria-labelledby="tabs-premium-tab"
                                    >
                                        <div className="row g-4">
                                            <div className="col-lg-4">
                                                <label className="menu-pricing-radio-card w-100">
                                                    <input
                                                        type="radio"
                                                        name="menu_plan"
                                                        defaultValue="Gourmet Marathon 3 Gang Menu"
                                                    />
                                                    <div className="menu-pricing-card">
                                                        <div className="menu-price-head">
                                                            <span className="badge-plan heading-font">
                                                                Premium
                                                            </span>
                                                            <h3 className="menu-title heading-font">
                                                                Genussmarathon
                                                                <br />
                                                                5-Gang-Menu
                                                            </h3>
                                                            <p className="menu-desc">
                                                                Gourmet event at the restaurant + 5-course menu:
                                                            </p>
                                                        </div>
                                                        <div className="menu-price-content">
                                                            <ul className="food-list">
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    First Course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5-1.png" />
                                                                    Intermediate Course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-34.png" />
                                                                    Main course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-34-1.png" />
                                                                    Dessert
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-34-2.png" />
                                                                    Cheese Plate
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="menu-price-foot d-flex justify-content-between align-items-end mt-auto">
                                                            <div>
                                                                <div className="small-price">3×341,00 €</div>
                                                                <div className="main-price heading-font">
                                                                    1.341,00 €
                                                                </div>
                                                            </div>
                                                            <button className="select-btn">Select</button>
                                                        </div>
                                                    </div>
                                                </label>
                                            </div>
                                            <div className="col-lg-4">
                                                <label className="menu-pricing-radio-card w-100">
                                                    <input
                                                        type="radio"
                                                        name="menu_plan"
                                                        defaultValue="Gourmet Marathon 3 Gang Menu"
                                                    />
                                                    <div className="menu-pricing-card">
                                                        <div className="ribbon heading-font">Best Selling</div>
                                                        <div className="menu-price-head">
                                                            <span className="badge-plan heading-font">
                                                                Premium
                                                            </span>
                                                            <h3 className="menu-title heading-font">
                                                                Genussmarathon
                                                                <br />
                                                                3-Gang-Menu
                                                            </h3>
                                                            <p className="menu-desc">
                                                                Gourmet event at the restaurant + 5-course menu:
                                                            </p>
                                                        </div>
                                                        <div className="menu-price-content">
                                                            <ul className="food-list">
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Starter
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-34.png" />
                                                                    Main course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-34-1.png" />
                                                                    Dessert
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="menu-price-foot d-flex justify-content-between align-items-end mt-auto">
                                                            <div>
                                                                <div className="small-price">3×341,00 €</div>
                                                                <div className="main-price heading-font">
                                                                    1.341,00 €
                                                                </div>
                                                            </div>
                                                            <button className="select-btn">Select</button>
                                                        </div>
                                                    </div>
                                                </label>
                                            </div>
                                            <div className="col-lg-4">
                                                <label className="menu-pricing-radio-card w-100">
                                                    <input
                                                        type="radio"
                                                        name="menu_plan"
                                                        defaultValue="Gourmet Marathon 3 Gang Menu"
                                                    />
                                                    <div className="menu-pricing-card">
                                                        <div className="menu-price-head">
                                                            <span className="badge-plan heading-font">
                                                                Premium
                                                            </span>
                                                            <h3 className="menu-title heading-font">
                                                                Genussmarathon
                                                                <br />
                                                                5-Gang-Menu
                                                            </h3>
                                                            <p className="menu-desc">
                                                                Gourmet event at the restaurant + 5-course menu:
                                                            </p>
                                                        </div>
                                                        <div className="menu-price-content">
                                                            <ul className="food-list">
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Soup
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Salad
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-34.png" />
                                                                    Main course
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="menu-price-foot d-flex justify-content-between align-items-end mt-auto">
                                                            <div>
                                                                <div className="small-price">3×341,00 €</div>
                                                                <div className="main-price heading-font">
                                                                    1.341,00 €
                                                                </div>
                                                            </div>
                                                            <button className="select-btn">Select</button>
                                                        </div>
                                                    </div>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Menu 2 */}
                                    <div
                                        className="tab-pane fade"
                                        id="tabs-standard"
                                        role="tabpanel"
                                        aria-labelledby="tabs-standard-tab"
                                    >
                                        <div className="row g-4">
                                            <div className="col-lg-4">
                                                <label className="menu-pricing-radio-card w-100">
                                                    <input
                                                        type="radio"
                                                        name="menu_plan"
                                                        defaultValue="Gourmet Marathon 3 Gang Menu"
                                                    />
                                                    <div className="menu-pricing-card">
                                                        <div className="menu-price-head">
                                                            <span className="badge-plan heading-font">
                                                                Premium
                                                            </span>
                                                            <h3 className="menu-title heading-font">
                                                                Genussmarathon
                                                                <br />
                                                                5-Gang-Menu
                                                            </h3>
                                                            <p className="menu-desc">
                                                                Gourmet event at the restaurant + 5-course menu:
                                                            </p>
                                                        </div>
                                                        <div className="menu-price-content">
                                                            <ul className="food-list">
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    First Course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Intermediate Course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Main course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Dessert
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="menu-price-foot d-flex justify-content-between align-items-end mt-auto">
                                                            <div>
                                                                <div className="small-price">3×341,00 €</div>
                                                                <div className="main-price heading-font">
                                                                    1.341,00 €
                                                                </div>
                                                            </div>
                                                            <button className="select-btn">Select</button>
                                                        </div>
                                                    </div>
                                                </label>
                                            </div>
                                            <div className="col-lg-4">
                                                <label className="menu-pricing-radio-card w-100">
                                                    <input
                                                        type="radio"
                                                        name="menu_plan"
                                                        defaultValue="Gourmet Marathon 3 Gang Menu"
                                                    />
                                                    <div className="menu-pricing-card">
                                                        <div className="menu-price-head">
                                                            <span className="badge-plan heading-font">
                                                                Premium
                                                            </span>
                                                            <h3 className="menu-title heading-font">
                                                                Genussmarathon
                                                                <br />
                                                                5-Gang-Menu
                                                            </h3>
                                                            <p className="menu-desc">
                                                                Gourmet event at the restaurant + 5-course menu:
                                                            </p>
                                                        </div>
                                                        <div className="menu-price-content">
                                                            <ul className="food-list">
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    First Course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Intermediate Course
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="menu-price-foot d-flex justify-content-between align-items-end mt-auto">
                                                            <div>
                                                                <div className="small-price">3×341,00 €</div>
                                                                <div className="main-price heading-font">
                                                                    1.341,00 €
                                                                </div>
                                                            </div>
                                                            <button className="select-btn">Select</button>
                                                        </div>
                                                    </div>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Menu 3 */}
                                    <div
                                        className="tab-pane fade"
                                        id="nav-flex"
                                        role="tabpanel"
                                        aria-labelledby="nav-flex-tab"
                                    >
                                        <div className="row g-4">
                                            <div className="col-lg-4">
                                                <label className="menu-pricing-radio-card w-100">
                                                    <input
                                                        type="radio"
                                                        name="menu_plan"
                                                        defaultValue="Gourmet Marathon 3 Gang Menu"
                                                    />
                                                    <div className="menu-pricing-card">
                                                        <div className="menu-price-head">
                                                            <span className="badge-plan heading-font">
                                                                Premium
                                                            </span>
                                                            <h3 className="menu-title heading-font">
                                                                Genussmarathon
                                                                <br />
                                                                5-Gang-Menu
                                                            </h3>
                                                            <p className="menu-desc">
                                                                Gourmet event at the restaurant + 5-course menu:
                                                            </p>
                                                        </div>
                                                        <div className="menu-price-content">
                                                            <ul className="food-list">
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    First Course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Intermediate Course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Main course
                                                                </li>
                                                                <li>
                                                                    <img src="https://genussmarathon.events/wp-content/uploads/image-5.png" />
                                                                    Dessert
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="menu-price-foot d-flex justify-content-between align-items-end mt-auto">
                                                            <div>
                                                                <div className="small-price">3×341,00 €</div>
                                                                <div className="main-price heading-font">
                                                                    1.341,00 €
                                                                </div>
                                                            </div>
                                                            <button className="select-btn">Select</button>
                                                        </div>
                                                    </div>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="meal-info-box">
                                <div className="row">
                                    <div className="col-md-4">
                                        <ul className="list-unstyled mb-0">
                                            <li>
                                                {" "}
                                                <i className="bi bi-geo-alt feature-icon" />
                                                <span>Along famous landmarks</span>
                                            </li>
                                            <li>
                                                <i className="bi bi-headset feature-icon" />
                                                <span>Technical support hotline included</span>
                                            </li>
                                            <li>
                                                <i className="bi bi-compass feature-icon" />
                                                <span>Exciting tasks for explorers</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-md-4">
                                        <ul className="list-unstyled mb-0">
                                            <li>
                                                <i className="bi bi-images feature-icon" />
                                                <span>Digital photo album as souvenir</span>
                                            </li>
                                            <li>
                                                <i className="bi bi-fork-knife feature-icon" />
                                                <span>Restaurant as the final stop</span>
                                            </li>
                                            <li>
                                                <i className="bi bi-person-badge feature-icon" />
                                                <span>Personal game operator included</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-md-4">
                                        <ul className="list-unstyled mb-0">
                                            <li>
                                                {" "}
                                                <i className="bi bi-camera feature-icon" />
                                                <span>Fun photo challenges</span>
                                            </li>
                                            <li>
                                                <i className="bi bi-ui-checks feature-icon" />
                                                <span>Varied question types</span>
                                            </li>
                                            <li>
                                                <i className="bi bi-people feature-icon" />
                                                <span>Team selfies at sights</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="border-dashed p-0" />
                        </div>
                        {/* Section 2: Beverages */}
                        <div className="packages-point-wrap">
                            {/* Section 1: Menus */}
                            <div className="packages-item-header">
                                <span>
                                    <i className="bi bi-check-circle" />
                                </span>
                                <div className="list-title-section">
                                    <h2 className="mb-2">Getränke wählen</h2>
                                </div>
                            </div>
                            <div className="beverages-price-tabs-wrapper">
                                {/* Menu 1 */}
                                <div className="row g-4">
                                    <div className="col-20">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font text-center">
                                                        Genussmarathon
                                                        <br />
                                                        5-Gang-Menu
                                                    </h3>
                                                    <p className="menu-desc text-center">
                                                        Gourmet event at the restaurant + 5-course menu:
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="food-list">
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Softdrinks
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Wasser
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Schorlen
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            alkoholfreies Bier
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto flex-column">
                                                    <div className="text-center">
                                                        <p className="menu-desc text-center">
                                                            Dauer: 2 Stunden
                                                        </p>
                                                        <div className="small-price">3×341,00 €</div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn mt-3 w-100">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-20">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font text-center">
                                                        Genussmarathon
                                                        <br />
                                                        5-Gang-Menu
                                                    </h3>
                                                    <p className="menu-desc text-center">
                                                        Gourmet event at the restaurant + 5-course menu:
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="food-list">
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Softdrinks
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Wasser
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Schorlen
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            alkoholfreies Bier
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto flex-column">
                                                    <div className="text-center">
                                                        <p className="menu-desc text-center">
                                                            Dauer: 2 Stunden
                                                        </p>
                                                        <div className="small-price">3×341,00 €</div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn mt-3 w-100">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-20">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font text-center">
                                                        Genussmarathon
                                                        <br />
                                                        5-Gang-Menu
                                                    </h3>
                                                    <p className="menu-desc text-center">
                                                        Gourmet event at the restaurant + 5-course menu:
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="food-list">
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Softdrinks
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Wasser
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Schorlen
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            alkoholfreies Bier
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Softdrinks
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Wasser
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Schorlen
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            alkoholfreies Bier
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto flex-column">
                                                    <div className="text-center">
                                                        <p className="menu-desc text-center">
                                                            Dauer: 2 Stunden
                                                        </p>
                                                        <div className="small-price">3×341,00 €</div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn mt-3 w-100">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-20">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font text-center">
                                                        Genussmarathon
                                                        <br />
                                                        5-Gang-Menu
                                                    </h3>
                                                    <p className="menu-desc text-center">
                                                        Gourmet event at the restaurant + 5-course menu:
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="food-list">
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Softdrinks
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Wasser
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Schorlen
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            alkoholfreies Bier
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Softdrinks
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Wasser
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Schorlen
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            alkoholfreies Bier
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto flex-column">
                                                    <div className="text-center">
                                                        <p className="menu-desc text-center">
                                                            Dauer: 2 Stunden
                                                        </p>
                                                        <div className="small-price">3×341,00 €</div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn mt-3 w-100">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-20">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font text-center">
                                                        Genussmarathon
                                                        <br />
                                                        5-Gang-Menu
                                                    </h3>
                                                    <p className="menu-desc text-center">
                                                        Gourmet event at the restaurant + 5-course menu:
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="food-list">
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Softdrinks
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Wasser
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Schorlen
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            alkoholfreies Bier
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Softdrinks
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Wasser
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            Schorlen
                                                        </li>
                                                        <li>
                                                            <img src="https://genussmarathon.events/wp-content/uploads/image-23.png" />
                                                            alkoholfreies Bier
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto flex-column">
                                                    <div className="text-center">
                                                        <p className="menu-desc text-center">
                                                            Dauer: 2 Stunden
                                                        </p>
                                                        <div className="small-price">3×341,00 €</div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn mt-3 w-100">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="border-dashed p-0 mt-5" />
                        </div>
                        {/* Section 3: Games */}
                        <div className="packages-point-wrap">
                            {/* Section 1: Menus */}
                            <div className="packages-item-header">
                                <span>
                                    <i className="bi bi-check-circle" />
                                </span>
                                <div className="list-title-section">
                                    <h2 className="mb-2">Customize now according to your wishes</h2>
                                    <div className="subtext">
                                        <p>Choose game type:</p>
                                    </div>
                                </div>
                            </div>
                            <div className="games-price-tabs-wrapper">
                                {/* Menu 1 */}
                                <div className="row g-4">
                                    <div className="col-lg-6">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <div className="menu-img mb-3">
                                                        <img
                                                            src="https://genussmarathon.events/wp-content/uploads/Rectangle-47.png"
                                                            alt=""
                                                            className="w-100"
                                                        />
                                                    </div>
                                                    <h3 className="menu-title heading-font">Battle Royale</h3>
                                                    <p className="menu-desc">
                                                        Fortnite x Pokemon Go x EscapeGame
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="list-content">
                                                        <li>For several teams in the competition</li>
                                                        <li>“Burning Ring of Fire” around the playing field</li>
                                                        <li>interactive special effects</li>
                                                        <li>Awards ceremony at the finish line</li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto">
                                                    <div className="text-center"></div>
                                                    <button className="select-btn mt-3">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-lg-6">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <div className="menu-img mb-3">
                                                        <img
                                                            src="https://genussmarathon.events/wp-content/uploads/Rectangle-46.png"
                                                            alt=""
                                                            className="w-100"
                                                        />
                                                    </div>
                                                    <h3 className="menu-title heading-font">Battle Royale</h3>
                                                    <p className="menu-desc">
                                                        Fortnite x Pokemon Go x EscapeGame
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="list-content">
                                                        <li>For several teams in the competition</li>
                                                        <li>“Burning Ring of Fire” around the playing field</li>
                                                        <li>interactive special effects</li>
                                                        <li>Awards ceremony at the finish line</li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto">
                                                    <div className="text-center"></div>
                                                    <button className="select-btn mt-3">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="individual-route-wrapper pt-5">
                                <div className="packages-item-header">
                                    <div className="list-title-section">
                                        <div className="subtext">
                                            <p>Choose Individual route</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-4">
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        No adjustments <br />
                                                        (start in City Center)
                                                    </h3>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto flex-row-reverse">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        No adjustments <br />
                                                        (start in City Center)
                                                    </h3>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto flex-row-reverse">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        No adjustments <br />
                                                        (start in City Center)
                                                    </h3>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto flex-row-reverse">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="individual-questions-wrapper pt-5">
                                <div className="packages-item-header">
                                    <div className="list-title-section">
                                        <div className="subtext">
                                            <p>Choose Individual questions &amp; design</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-4">
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        No adjustments <br />
                                                        (start in City Center)
                                                    </h3>
                                                    <p className="menu-desc">
                                                        Customization of the app design to match your corporate
                                                        branding:
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="list-content list-unstyled py-3">
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            Integration of your logo
                                                        </li>
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            Adaptation of one color
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto pt-4">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        Custom Quiz <br />
                                                        Catalogue
                                                    </h3>
                                                    <p className="menu-desc">
                                                        We integrate your content into the rally!Product
                                                        knowledge, Let’s talk! We’ll advise you on all option
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="list-content list-unstyled py-3">
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            Your questions
                                                        </li>
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            Your content
                                                        </li>
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            Your game
                                                        </li>
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            Management team
                                                        </li>
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            Your new strategy
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto pt-4">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        Tailor made <br />
                                                        Package
                                                    </h3>
                                                    <p className="menu-desc">
                                                        We integrate your content into the rally!Product
                                                        knowledge, Let’s talk! We’ll advise you on all option
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="list-content list-unstyled py-3">
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            CD Pack
                                                        </li>
                                                        <li>
                                                            <i className="bi bi-check-circle color-checked" />
                                                            Custom Quiz combined
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto pt-4">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="border-dashed p-0 mt-5" />
                        </div>
                        {/* Section 4: Individual route */}
                        <div className="packages-point-wrap">
                            {/* Section 1: Menus */}
                            <div className="packages-item-header">
                                <span>
                                    <i className="bi bi-check-circle" />
                                </span>
                                <div className="list-title-section">
                                    <h2 className="mb-2">Choose Personal care</h2>
                                    <div className="subtext">
                                        <p>Choose personal care:</p>
                                    </div>
                                </div>
                            </div>
                            <div className="personal-care-tabs-wrapper">
                                {/* Menu 1 */}
                                <div className="row g-4">
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        Self-Hosted via Client
                                                    </h3>
                                                    <p className="menu-desc">
                                                        The introduction and closing are carried out by the host
                                                        or a member of your team. We are happy to provide a
                                                        guideline for this.
                                                    </p>
                                                </div>
                                                <div className="menu-price-content"></div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto pt-4">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        Hosted via Restaurant
                                                    </h3>
                                                    <p className="menu-desc">
                                                        With this option, the restaurant acts as the on-site
                                                        host. The restaurant team conducts the award ceremony
                                                        and, depending on the selected format, presents the
                                                        prizes or certificates to the winning team. A perfect
                                                        choice for groups looking for a smooth and simple
                                                        experience at the venue.
                                                    </p>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto pt-4">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="col-lg-4">
                                        <label className="menu-pricing-radio-card w-100">
                                            <input
                                                type="radio"
                                                name="menu_plan"
                                                defaultValue="Gourmet Marathon 3 Gang Menu"
                                            />
                                            <div className="menu-pricing-card">
                                                <div className="menu-price-head">
                                                    <h3 className="menu-title heading-font mb-4">
                                                        Master of Ceremony
                                                    </h3>
                                                    <p className="menu-desc">
                                                        Your friendly and professional live support:Your
                                                        friendly and professional live support:
                                                    </p>
                                                </div>
                                                <div className="menu-price-content">
                                                    <ul className="list-content list-unstyled py-3">
                                                        <li>🎤 Moderation &amp; team building</li>
                                                        <li>🖥️ Technical support</li>
                                                        <li>🧩 Content assistance</li>
                                                        <li>🏆 Awards &amp; closing moderation</li>
                                                        <li>🚗 Travel costs billed</li>
                                                    </ul>
                                                </div>
                                                <div className="menu-price-foot d-flex justify-content-between align-items-center mt-auto pt-4">
                                                    <div>
                                                        <div className="main-price heading-font">
                                                            1.341,00 €
                                                        </div>
                                                    </div>
                                                    <button className="select-btn">Select</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Sidebar */}
                    <div className="col-lg-3"></div>
                </div>
                <div className="row">
                    <div className="col-lg-3">
                        <div className="sidebar-checkout-wrap">
                            <div className="sidbar-checkout-head border-bottom">
                                <img
                                    src="https://gourmetmarathon.events/wp-content/plugins/cpq-plugin/images/logo_gourmetmarathon_black.png"
                                    alt=""
                                />
                            </div>
                            <div className="sidbar-checkout-content">
                                <ul className="side-menu p-0 heading-font">
                                    <li className="active">
                                        <i className="bi bi-check-circle" /> General Info
                                    </li>
                                    <li className="progress-work">
                                        <i className="bi bi-check-circle" /> Edition
                                    </li>
                                    <li>
                                        <i className="bi bi-check-circle" /> Drinks
                                    </li>
                                    <li>
                                        <i className="bi bi-check-circle" /> Game
                                    </li>
                                    <li>
                                        <i className="bi bi-check-circle" /> Additionals
                                    </li>
                                </ul>
                            </div>
                            <div className="sidbar-checkout-foot border-top">
                                <div className="checkout-info d-flex justify-content-between align-items-center">
                                    <div>Number of persons</div>
                                    <div>
                                        <span className="nop">5</span> 341,00 €
                                    </div>
                                </div>
                                <div className="checkout-info d-flex justify-content-between align-items-center">
                                    <div className="d-flex align-items-center">
                                        {" "}
                                        <span className="info-icon me-2">
                                            <i className="bi bi-info-circle" />
                                        </span>
                                        Number of persons
                                    </div>
                                    <div> 341,00 €</div>
                                </div>
                                <div className="border-dashed total-sum d-flex justify-content-between align-items-center">
                                    <small>SUM (net):</small>
                                    <strong>1.341,00 €</strong>
                                </div>
                                <button className="btn btn-gold w-100">Checkout</button>
                                <button className="btn pdf-link w-100">
                                    <i className="bi bi-file-earmark-pdf-fill" />
                                    Download PDF
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}

export default Test