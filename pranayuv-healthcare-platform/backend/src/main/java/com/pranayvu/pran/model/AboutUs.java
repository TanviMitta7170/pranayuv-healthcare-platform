package com.pranayvu.pran.model;

import jakarta.persistence.*;

@Entity
@Table(name = "about_us")
public class AboutUs {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    // TEXT | VIDEO | IMAGE
    private String type;

    // For ordering like Home page
    private int position;

    // Media file URL or path
    private String mediaFile;

    /* ===== Getters & Setters ===== */
    public Long getId() { return id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public int getPosition() { return position; }
    public void setPosition(int position) { this.position = position; }

    public String getMediaFile() { return mediaFile; }
    public void setMediaFile(String mediaFile) { this.mediaFile = mediaFile; }
}
