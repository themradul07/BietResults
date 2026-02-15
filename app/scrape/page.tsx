"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Home() {
  const [showHiddenContent, setShowHiddenContent] = useState(false);
  const [delayedContent, setDelayedContent] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Simulate delayed content loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedContent([
        "This content was loaded after the initial page render",
        "Basic scrapers might miss this content",
        "Puppeteer can wait for this content to load",
      ]);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const loadMoreContent = () => {
    setLoading(true);
    setTimeout(() => {
      setDelayedContent((prev) => [
        ...prev,
        "Dynamically added content after user interaction",
        "This demonstrates AJAX loading behavior",
        "Puppeteer can trigger and wait for this content",
      ]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="container mx-auto py-10 space-y-8">
      <header className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-2" id="main-title">
          Web Scraping Demo Site
        </h1>
        <p className="text-gray-500" id="site-description">
          This site demonstrates different scraping scenarios from basic to
          advanced
        </p>
      </header>

      {/* Easy to scrape static content */}
      <Card id="static-content-section" className="border-green-200">
        <CardHeader>
          <CardTitle id="static-section-title">
            Static Content (Easy to Scrape)
          </CardTitle>
          <CardDescription id="static-section-description">
            This content is always visible in the HTML and easy to scrape with
            basic methods
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2" id="product-list">
            <li className="product" data-product-id="1">
              <span className="product-name">Product 1</span> -
              <span className="product-price">$19.99</span> -
              <span className="product-category">Electronics</span>
              <p className="product-description">
                This is a description for Product 1
              </p>
            </li>
            <li className="product" data-product-id="2">
              <span className="product-name">Product 2</span> -
              <span className="product-price">$29.99</span> -
              <span className="product-category">Clothing</span>
              <p className="product-description">
                This is a description for Product 2
              </p>
            </li>
            <li className="product" data-product-id="3">
              <span className="product-name">Product 3</span> -
              <span className="product-price">$39.99</span> -
              <span className="product-category">Home</span>
              <p className="product-description">
                This is a description for Product 3
              </p>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Hidden content revealed by button click */}
      <Card id="hidden-content-section" className="border-yellow-200">
        <CardHeader>
          <CardTitle id="hidden-section-title">
            Hidden Content (Needs Interaction)
          </CardTitle>
          <CardDescription id="hidden-section-description">
            This content is only visible after clicking the button -
            demonstrating why you need Puppeteer
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={() => setShowHiddenContent(!showHiddenContent)}
            id="reveal-button"
            className="mb-4"
          >
            {showHiddenContent
              ? "Hide Secret Content"
              : "Reveal Secret Content"}
          </Button>

          {showHiddenContent && (
            <div id="hidden-data" className="p-4 bg-gray-100 rounded-md">
              <h3 className="font-bold mb-2" id="hidden-data-title">
                Secret Information
              </h3>
              <ul className="list-disc pl-5" id="hidden-data-list">
                <li className="hidden-item">
                  Secret data point #1: Special offer code: XYZ123
                </li>
                <li className="hidden-item">
                  Secret data point #2: Limited time promotion ends tomorrow
                </li>
                <li className="hidden-item">
                  Secret data point #3: Hidden product category available
                </li>
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delayed content loading */}
      <Card id="delayed-content-section" className="border-red-200">
        <CardHeader>
          <CardTitle id="delayed-section-title">
            Delayed Content (Timing Issues)
          </CardTitle>
          <CardDescription id="delayed-section-description">
            This content loads after a delay - demonstrating why basic scrapers
            might miss it
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div id="delayed-content" className="mb-4">
            {delayedContent.length > 0 ? (
              <ul className="list-disc pl-5">
                {delayedContent.map((item, index) => (
                  <li key={index} className="delayed-item">
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">Content is loading...</p>
            )}
          </div>

          <Button
            onClick={loadMoreContent}
            disabled={loading}
            id="load-more-button"
          >
            {loading ? "Loading..." : "Load More Content"}
          </Button>
        </CardContent>
      </Card>

      {/* Form that requires interaction */}
      <Card id="form-section" className="border-blue-200">
        <CardHeader>
          <CardTitle id="form-section-title">Interactive Form</CardTitle>
          <CardDescription id="form-section-description">
            This form requires filling out and submission - demonstrates
            Puppeteer&apos;s ability to interact
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="space-y-4"
            id="demo-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "Form submitted! In a real scraping scenario, Puppeteer would handle this interaction."
              );
            }}
          >
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Enter your name" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="Enter your email" />
            </div>
            <Button type="submit" id="submit-form">
              Submit Form
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
