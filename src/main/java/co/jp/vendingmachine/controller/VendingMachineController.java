package co.jp.vendingmachine.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class VendingMachineController {

    @GetMapping("/")
    public String showVendingMachinePage(Model model) {
        model.addAttribute("message", "");
        model.addAttribute("cash", 0);
        return "vendingMachine";
    }
}
