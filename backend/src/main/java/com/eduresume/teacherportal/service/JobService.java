package com.eduresume.teacherportal.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Collections;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class JobService {

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${institution.api.url}")
    private String institutionApiUrl;

    @SuppressWarnings("unchecked")
    public List<Map<String, Object>> searchJobs(String city, String subject,
                                                  String employmentType, Double minSalary, Double maxSalary) {
        try {
            UriComponentsBuilder builder = UriComponentsBuilder
                    .fromHttpUrl(institutionApiUrl + "/api/jobs");
            if (city != null && !city.isEmpty()) builder.queryParam("city", city);
            if (subject != null && !subject.isEmpty()) builder.queryParam("subject", subject);
            if (employmentType != null && !employmentType.isEmpty())
                builder.queryParam("employmentType", employmentType);
            if (minSalary != null) builder.queryParam("minSalary", minSalary);
            String url = builder.toUriString();
            Object response = restTemplate.getForObject(url, Object.class);
            return objectMapper.convertValue(response, new TypeReference<List<Map<String, Object>>>() {});
        } catch (Exception e) {
            log.error("Failed to fetch jobs from institution portal: {}", e.getMessage());
            return Collections.emptyList();
        }
    }

    @SuppressWarnings("unchecked")
    public Map<String, Object> getJobById(Long id) {
        try {
            Object response = restTemplate.getForObject(institutionApiUrl + "/api/jobs/" + id, Object.class);
            return objectMapper.convertValue(response, new TypeReference<Map<String, Object>>() {});
        } catch (Exception e) {
            log.error("Failed to fetch job {}: {}", id, e.getMessage());
            return Collections.emptyMap();
        }
    }
}
