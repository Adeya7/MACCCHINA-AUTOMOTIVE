"use client";

import { useState, type FormEvent } from "react";
import { findManufacturer, normalizeCatalogueName } from "@/data/manufacturer-catalogue";
import { useDashboardData } from "../DashboardDataProvider";
import { DashboardIcon } from "../DashboardShell";
import styles from "./vehicles.module.css";

export default function ManufacturerCatalogueManager() {
  const { manufacturerCatalogue, addManufacturer, addManufacturerModel, removeManufacturerModel } = useDashboardData();
  const [manufacturer, setManufacturer] = useState("");
  const [country, setCountry] = useState("");
  const [aliases, setAliases] = useState("");
  const [modelManufacturer, setModelManufacturer] = useState("");
  const [model, setModel] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  function addMake(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = manufacturer.trim();
    const aliasList = aliases.split(",").map((item) => item.trim()).filter(Boolean);
    if (!name || !country.trim()) return setError("Enter a manufacturer name and country or region.");
    if ([name, ...aliasList].some((entry) => findManufacturer(entry, manufacturerCatalogue))) return setError("That name or alias already matches a catalogue manufacturer.");
    if (new Set([name, ...aliasList].map(normalizeCatalogueName)).size !== aliasList.length + 1) return setError("Use a different spelling for each name and alias.");
    addManufacturer({ name, country: country.trim(), aliases: aliasList, models: [] });
    setManufacturer("");
    setCountry("");
    setAliases("");
    setError("");
    setFeedback(`${name} added to this temporary catalogue session.`);
  }

  function addModel(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = model.trim();
    if (!modelManufacturer || !value) return setError("Choose a manufacturer and enter a model name.");
    const existing = manufacturerCatalogue.find((item) => item.name === modelManufacturer);
    if (existing?.models.some((item) => normalizeCatalogueName(item) === normalizeCatalogueName(value))) return setError("That model already exists for this manufacturer.");
    addManufacturerModel(modelManufacturer, value);
    setModel("");
    setError("");
    setFeedback(`${value} added to ${modelManufacturer} for this temporary catalogue session.`);
  }

  return <details className={styles.catalogueManager}>
    <summary><span><span className={styles.eyebrow}>CATALOGUE ADMINISTRATION</span><strong>Manage manufacturers and models</strong></span><DashboardIcon name="plus" size={18} /></summary>
    <p>Search the curated starter catalogue or add custom makes and models. Additions are shared across dashboard pages in memory and reset on reload.</p>
    <div className={styles.catalogueForms}>
      <form className={styles.catalogueForm} onSubmit={addMake}>
        <h3>Add manufacturer</h3>
        <label>Manufacturer name<input value={manufacturer} onChange={(event) => setManufacturer(event.target.value)} required placeholder="e.g. Example Motors" /></label>
        <label>Country or region<input value={country} onChange={(event) => setCountry(event.target.value)} required placeholder="e.g. Kenya" /></label>
        <label>Aliases <small>comma separated, optional</small><input value={aliases} onChange={(event) => setAliases(event.target.value)} placeholder="Alternative spellings" /></label>
        <button className={styles.catalogueButton} type="submit">Add to demo catalogue</button>
      </form>
      <form className={styles.catalogueForm} onSubmit={addModel}>
        <h3>Add model</h3>
        <label>Manufacturer<select value={modelManufacturer} onChange={(event) => setModelManufacturer(event.target.value)} required><option value="">Select a manufacturer</option>{manufacturerCatalogue.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
        <label>Model name<input value={model} onChange={(event) => setModel(event.target.value)} required placeholder="e.g. Example One" /></label>
        <button className={styles.catalogueButton} type="submit">Add model</button>
        {modelManufacturer && <div className={styles.managedModels}><span>Models for {modelManufacturer}</span><ul>{manufacturerCatalogue.find((item) => item.name === modelManufacturer)?.models.map((item) => <li key={item}><span>{item}</span><button type="button" onClick={() => { removeManufacturerModel(modelManufacturer, item); setFeedback(`${item} removed from this temporary catalogue session.`); }}>Remove</button></li>)}</ul></div>}
      </form>
    </div>
    {error && <p className={styles.catalogueError} role="alert">{error}</p>}
    {feedback && <p className={styles.catalogueFeedback} role="status">{feedback}</p>}
    <span className={styles.catalogueCount}>{manufacturerCatalogue.length} manufacturer entries in this session · editorial starter data is not exhaustive</span>
  </details>;
}
