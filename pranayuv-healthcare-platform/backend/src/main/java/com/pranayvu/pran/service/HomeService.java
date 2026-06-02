package com.pranayvu.pran.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pranayvu.pran.model.HomeContent;
import com.pranayvu.pran.repo.HomeContentRepo;

@Service
public class HomeService {
	@Autowired
    private HomeContentRepo repo;

    // PUBLIC HOME DATA
    public Map<String, List<HomeContent>> getHomeData() {

        Map<String, List<HomeContent>> response = new HashMap<>();

        response.put("carousel", repo.findByTypeOrderByPriorityAsc("CAROUSEL"));
        response.put("blogs", repo.findByTypeOrderByPriorityAsc("BLOG"));
        response.put("incubated", repo.findByTypeOrderByPriorityAsc("INCUBATED"));
        response.put("certified", repo.findByTypeOrderByPriorityAsc("CERTIFIED"));
        response.put("sections", repo.findByTypeOrderByPriorityAsc("SECTION"));

        return response;
    }

    //  ADMIN CRUD
    public HomeContent add(HomeContent content) {
        return repo.save(content);
    }

    public HomeContent update(Long id, HomeContent content) {
        content.setId(id);
        return repo.save(content);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public List<HomeContent> getByType(String type) {
        return repo.findByTypeOrderByPriorityAsc(type);
    }
}
