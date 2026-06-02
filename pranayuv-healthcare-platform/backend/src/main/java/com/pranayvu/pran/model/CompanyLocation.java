package com.pranayvu.pran.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "company_locations")
public class CompanyLocation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String country;
    private String city;

    private double latitude;
    private double longitude;

    // Optional: for globe label
    private String label;

    // Getters & Setters
    public Long getId() { return id; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) { this.latitude = latitude; }

    @JsonProperty("lat")
    public double getLatitudeLat() { return latitude; }

    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }

    @JsonProperty("lng")
    public double getLongitudeLng() { return longitude; }

    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }
}
