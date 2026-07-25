package com.erpgrafica.service;

import com.erpgrafica.domain.Cliente;
import com.erpgrafica.domain.Pedido;
import com.erpgrafica.domain.Produto;
import com.erpgrafica.domain.TransacaoFinanceira;
import com.erpgrafica.repository.ClienteRepository;
import com.erpgrafica.repository.PedidoRepository;
import com.erpgrafica.repository.ProdutoRepository;
import com.erpgrafica.repository.TransacaoFinanceiraRepository;
import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.PrintWriter;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RelatorioService {

    private final ClienteRepository clienteRepository;
    private final PedidoRepository pedidoRepository;
    private final ProdutoRepository produtoRepository;
    private final TransacaoFinanceiraRepository transacaoRepository;

    public byte[] geradorPdfGenerico(String titulo, List<String[]> headersEValores) throws Exception {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document();
        PdfWriter.getInstance(document, out);
        document.open();

        Font fontTitulo = new Font(Font.HELVETICA, 18, Font.BOLD);
        Paragraph para = new Paragraph("RELATÓRIO - " + titulo.toUpperCase(), fontTitulo);
        para.setAlignment(Paragraph.ALIGN_CENTER);
        para.setSpacingAfter(20);
        document.add(para);

        if (!headersEValores.isEmpty()) {
            int numCols = headersEValores.get(0).length;
            PdfPTable table = new PdfPTable(numCols);
            table.setWidthPercentage(100);

            for (String[] row : headersEValores) {
                for (String cellText : row) {
                    table.addCell(cellText != null ? cellText : "");
                }
            }
            document.add(table);
        }

        document.close();
        return out.toByteArray();
    }

    public byte[] geradorExcelGenerico(String nomeAba, List<String[]> matrizData) throws Exception {
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet(nomeAba);

        int rowIdx = 0;
        for (String[] rowData : matrizData) {
            Row row = sheet.createRow(rowIdx++);
            int colIdx = 0;
            for (String cellVal : rowData) {
                Cell cell = row.createCell(colIdx++);
                cell.setCellValue(cellVal != null ? cellVal : "");
            }
        }

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();
        return out.toByteArray();
    }

    public byte[] geradorCsvGenerico(List<String[]> matrizData) throws Exception {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        PrintWriter writer = new PrintWriter(out);

        for (String[] row : matrizData) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < row.length; i++) {
                String val = row[i] != null ? row[i].replace(";", ",") : "";
                sb.append("\"").append(val).append("\"");
                if (i < row.length - 1) sb.append(";");
            }
            writer.println(sb.toString());
        }

        writer.flush();
        return out.toByteArray();
    }

    public List<String[]> exportarDadosClientes() {
        List<Cliente> clientes = clienteRepository.findAll();
        List<String[]> data = new java.util.ArrayList<>();
        data.add(new String[]{"ID", "Nome", "CPF/CNPJ", "WhatsApp", "Telefone", "Cidade", "UF"});

        for (Cliente c : clientes) {
            data.add(new String[]{
                    c.getId().toString(), c.getNome(), c.getCpfCnpj(), c.getWhatsapp(), c.getTelefone(), c.getCidade(), c.getEstado()
            });
        }
        return data;
    }

    public List<String[]> exportarDadosPedidos() {
        List<Pedido> pedidos = pedidoRepository.findAll();
        List<String[]> data = new java.util.ArrayList<>();
        data.add(new String[]{"Número", "Cliente", "Responsável", "Prazo", "Status", "Valor Subtotal", "Desconto", "Valor Final"});

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
        for (Pedido p : pedidos) {
            data.add(new String[]{
                    p.getNumeroPedido(),
                    p.getCliente().getNome(),
                    p.getFuncionarioResponsavel().getNome(),
                    p.getPrazo() != null ? p.getPrazo().format(fmt) : "",
                    p.getStatus().name(),
                    p.getValorSubtotal().toString(),
                    p.getDesconto().toString(),
                    p.getValorFinal().toString()
            });
        }
        return data;
    }
}
