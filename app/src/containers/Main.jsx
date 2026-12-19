import React, { Component, Suspense, lazy } from "react";
import { HashRouter as Router, Route, Routes } from "react-router-dom";
import Home from "../pages/home/HomeComponent.jsx";
import { settings } from "../portfolio.jsx";

const CV = lazy(() => import('../pages/cv/CV.jsx'));
const Splash = lazy(() => import("../pages/splash/Splash.jsx"));
const Education = lazy(() => import("../pages/EduEx/EducationComponent.jsx"));
const Contact = lazy(() => import("../pages/contact/ContactComponent.jsx"));
const Projects = lazy(() => import("../pages/projects/Projects.jsx"));
const AboutMeComponent = lazy(() => import("../pages/aboutMe/AboutMeComponent.jsx"));

// Initialize Google Analytics page tracking
// ReactGA.initialize("YOUR_GOOGLE_ANALYTICS_TRACKING_ID");

class Main extends Component {

  render() {
    return (
        <div>
          <Router>
            <Suspense fallback={null}>
            <Routes>
              <Route path="/cv" element={<CV/>}/>
              {settings.isSplash ? (
                  <>
                    <Route
                        path="/"
                        element={<Splash theme={this.props.theme} />}
                    />
                    <Route
                        path="/home"
                        element={<Home theme={this.props.theme} />}
                    />
                    <Route
                        path="/about"
                        element={<AboutMeComponent theme={this.props.theme} />}
                    />
                    <Route
                        path="/education"
                        element={<Education theme={this.props.theme} />}
                    />
                    <Route
                        path="/contact"
                        element={<Contact theme={this.props.theme} />}
                    />
                    {/*<Route*/}
                    {/*    path="/splash"*/}
                    {/*    element={<Splash theme={this.props.theme} />}*/}
                    {/*/>*/}
                    <Route
                        path="/projects"
                        element={<Projects theme={this.props.theme} />}
                    />
                  </>
              ) : (
                  <>
                    <Route
                        path="/"
                        element={<Home theme={this.props.theme} />}
                    />
                    <Route
                        path="/home"
                        element={<Home theme={this.props.theme} />}
                    />
                    <Route
                        path="/about"
                        element={<AboutMeComponent theme={this.props.theme} />}
                    />
                    <Route
                        path="/education"
                        element={<Education theme={this.props.theme} />}
                    />
                    <Route
                        path="/contact"
                        element={<Contact theme={this.props.theme} />}
                    />
                    <Route
                        path="/projects"
                        element={<Projects theme={this.props.theme} />}
                    />
                  </>
              )}
            </Routes>
            </Suspense>
          </Router>
        </div>
    );
  }
}

export default Main;
