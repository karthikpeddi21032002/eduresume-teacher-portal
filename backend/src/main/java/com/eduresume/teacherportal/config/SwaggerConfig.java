package com.eduresume.teacherportal.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class SwaggerConfig {

    private static final String SECURITY_SCHEME_NAME = "bearerAuth";

    @Bean
    public OpenAPI openAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("EduRecruit — Teacher Portal API")
                        .description("""
                                REST API for EduRecruit Teacher/Staff Portal.

                                Build your teaching career:
                                - **Auth**: Register as Teacher/Staff and login to get a JWT Bearer token
                                - **Profile**: Manage your personal profile and upload your resume
                                - **Qualifications**: Add your educational qualifications
                                - **Experience**: Add work experience entries
                                - **Subjects**: Select subjects you can teach
                                - **Jobs**: Search and view job postings from institutions
                                - **Applications**: Apply to jobs, track status, withdraw applications
                                - **Saved Jobs**: Bookmark jobs to apply later
                                - **Dashboard**: Overview of your application pipeline

                                **Authentication**: Use `POST /api/auth/login` to obtain a token, then click **Authorize** and paste it as `Bearer <token>`.
                                """)
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("EduRecruit Support")
                                .email("support@eduresume.com"))
                        .license(new License().name("MIT").url("https://opensource.org/licenses/MIT")))
                .servers(List.of(
                        new Server().url("http://localhost:8083").description("Local Development")))
                .addSecurityItem(new SecurityRequirement().addList(SECURITY_SCHEME_NAME))
                .components(new Components()
                        .addSecuritySchemes(SECURITY_SCHEME_NAME,
                                new SecurityScheme()
                                        .name(SECURITY_SCHEME_NAME)
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")
                                        .description("Enter your JWT token (without the 'Bearer ' prefix)")));
    }
}
